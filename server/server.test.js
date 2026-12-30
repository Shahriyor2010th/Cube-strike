import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";
import WebSocket from "ws";

const PORT = 8799;
let server;

/** A small player: commands, and waiting for the next message of a kind. */
class Player {
  got = [];
  static async open(name, ip = "10.0.0.1") {
    const p = new Player();
    p.ws = new WebSocket(`ws://localhost:${PORT}`, { headers: { "cf-connecting-ip": ip } });
    p.ws.on("message", (d, bin) => p.got.push(bin ? { bin: d } : d.toString()[0] === "{" ? JSON.parse(d) : { text: d.toString() }));
    await new Promise((r, j) => p.ws.on("open", r).on("error", j));
    p.do({ a: "name", name });
    return p;
  }
  do(message) {
    this.ws.send(typeof message === "string" || Buffer.isBuffer(message) ? message : JSON.stringify(message));
  }
  async next(test) {
    for (let i = 0; i < 100; i++) {
      const at = this.got.findIndex(test);
      if (at >= 0) return this.got.splice(at, 1)[0];
      await new Promise((r) => setTimeout(r, 20));
    }
    throw new Error(`nothing came, got ${JSON.stringify(this.got)}`);
  }
  answer = (a) => this.next((m) => m.a === a);
}

before(async () => {
  server = spawn(process.execPath, ["index.js"], { env: { ...process.env, PORT }, stdio: ["ignore", "pipe", "inherit"] });
  await new Promise((r) => server.stdout.once("data", r));
});
after(() => server.kill());

test("private room: only with the right code, never in the list", async () => {
  const [host, guest] = await Promise.all([Player.open("Host"), Player.open("<b>Guest</b>")]);
  host.do({ a: "create", public: false, code: "123456" });
  assert.match((await host.answer("error")).error, /7 to 12/);
  host.do({ a: "create", public: false, code: "1234567" });
  await host.answer("created");
  guest.do({ a: "create", public: false, code: "1234567" });
  assert.match((await guest.answer("error")).error, /already used/);
  guest.do({ a: "join", code: "1234567" });
  assert.match((await guest.answer("error")).error, /still choosing/);
  host.do({ a: "started", map: 3, mode: 1 });
  guest.do({ a: "join", code: "7654321" });
  assert.match((await guest.answer("error")).error, /No room/);
  guest.do({ a: "leave" });
  await guest.next((m) => m.a === "rooms" && m.rooms.length === 0);
  guest.do({ a: "join", code: "1234567" });
  const { map, mode } = await guest.answer("joined");
  assert.deepEqual([map, mode], [3, 1]);
  host.do({ a: "leave" });
  assert.equal((await guest.answer("closed")).reason, "The host left the room");
  [host, guest].forEach((p) => p.ws.close());
});

test("public room: list, messages, new host", async () => {
  const [a, b, c] = await Promise.all(["Ann", "Bob", "Cid"].map((name) => Player.open(name)));
  a.do({ a: "create", public: true });
  const { me: idA } = await a.answer("created");
  a.do({ a: "started", map: 1, mode: 0 });
  const { rooms } = await b.next((m) => m.a === "rooms" && m.rooms.length);
  assert.equal(rooms[0].name, "Ann");
  b.do({ a: "join", id: rooms[0].id });
  const { me: idB } = await b.answer("joined");
  c.do({ a: "join", id: rooms[0].id });
  await c.answer("joined");
  b.do({ a: "playing" });
  b.do("[1]");
  assert.equal((await a.next((m) => m.text)).text, `${idB}|[1]`);
  b.do(Buffer.from([7, 0]));
  const { bin } = await a.next((m) => m.bin);
  assert.deepEqual([bin.readUInt16LE(0), bin.readUInt16LE(2)], [idB, 7]);
  a.do(`${idB}|[2]`);
  assert.equal((await b.next((m) => m.text)).text, "[2]");
  a.do("0|[3]");
  assert.equal((await b.next((m) => m.text)).text, "[3]");
  assert.ok(!c.got.some((m) => m.text), "a player who still chooses a side gets no match messages");
  a.ws.close();
  assert.equal((await b.answer("host")).id, idB);
  assert.notEqual(idA, idB);
  [b, c].forEach((p) => p.ws.close());
});

test("the host looks into another app: the room stays open and is given back", async () => {
  const [host, guest] = await Promise.all([Player.open("Host", "10.0.5.1"), Player.open("Guest", "10.0.5.2")]);
  host.do({ a: "create", public: false, code: "2222222" });
  const { id, key, me } = await host.answer("created");
  host.do({ a: "started", map: 2, mode: 0 });
  host.ws.terminate();
  await new Promise((r) => setTimeout(r, 100));
  guest.do({ a: "join", code: "2222222" });
  assert.equal((await guest.answer("joined")).map, 2);
  const back = await Player.open("Host", "10.0.5.1");
  back.do({ a: "resume", id, key });
  assert.equal((await back.answer("resumed")).me, me);
  guest.do({ a: "playing" });
  guest.do("[1]");
  assert.match((await back.next((m) => m.text)).text, /\|\[1\]$/);

  // away again: now the guest plays and takes over, the old host comes back as a normal player
  back.ws.terminate();
  assert.match((await guest.answer("host")).key, /^\w{24}$/);
  for (const wrong of [key, null, undefined]) {
    const again = await Player.open("Host", "10.0.5.1");
    again.do({ a: "resume", id, key: wrong });
    await again.answer("joined");
    again.ws.close();
  }
  guest.ws.close();
});

test("a guest who plays while the host is away becomes the host", async () => {
  const [host, guest] = await Promise.all([Player.open("Host", "10.0.6.1"), Player.open("Guest", "10.0.6.2")]);
  host.do({ a: "create", public: false, code: "3333333" });
  await host.answer("created");
  host.do({ a: "started", map: 2, mode: 0 });
  host.ws.terminate();
  await new Promise((r) => setTimeout(r, 100));
  guest.do({ a: "join", code: "3333333" });
  const { me } = await guest.answer("joined");
  guest.do({ a: "playing" });
  assert.equal((await guest.answer("host")).id, me);
  guest.do({ a: "leave" });
  guest.do({ a: "join", code: "3333333" });
  assert.match((await guest.answer("error")).error, /No room/);
  guest.ws.close();
});

test("after a restart of the server the host opens the room again; a reloaded page can reuse its code", async () => {
  const host = await Player.open("Host", "10.0.7.1");
  host.do({ a: "resume", id: "gone", key: "old", public: false, code: "4444444", map: 5, mode: 2 });
  await host.answer("resumed");
  host.ws.terminate();
  await new Promise((r) => setTimeout(r, 100));
  const again = await Player.open("Host", "10.0.7.1");
  again.do({ a: "create", public: false, code: "4444444" });
  await again.answer("created");
  again.ws.close();
});

test("no message contains an address", async () => {
  const [a, b] = await Promise.all([Player.open("A", "10.77.66.55"), Player.open("B", "10.77.66.44")]);
  const all = [];
  for (const p of [a, b]) p.ws.on("message", (d) => all.push(d.toString()));
  a.do({ a: "create", public: true });
  const { id } = await a.answer("created");
  a.do({ a: "started", map: 0, mode: 0 });
  b.do({ a: "join", id });
  await b.answer("joined");
  b.do({ a: "playing" });
  a.ws.close();
  await b.answer("host");
  assert.ok(all.length > 3 && !all.join().includes("10.77"));
  b.ws.close();
});

test("a full room lets nobody in", async () => {
  const all = await Promise.all(Array.from({ length: 11 }, (_, i) => Player.open(`P${i}`)));
  all[0].do({ a: "create", public: false, code: "99999999" });
  await all[0].answer("created");
  all[0].do({ a: "started", map: 0, mode: 0 });
  for (const p of all.slice(1, 10)) {
    p.do({ a: "join", code: "99999999" });
    await p.answer("joined");
  }
  all[10].do({ a: "join", code: "99999999" });
  assert.match((await all[10].answer("error")).error, /full/);
  all.forEach((p) => p.ws.close());
});

/* ---------- attacks: the server has to survive all of them ---------- */

const closed = (p) => new Promise((r) => (p.ws.readyState === 3 ? r(true) : p.ws.on("close", () => r(true))));
const alive = async () => {
  const p = await Player.open("Check", "10.9.9.9");
  await p.answer("rooms");
  p.ws.close();
};

test("broken messages do not stop the server", async () => {
  const bad = { toString: 1, valueOf: 1 };
  const messages = [
    { a: "name", name: bad }, { a: "create", public: true }, { a: "started", map: bad, mode: bad }, { a: "join", id: bad },
    { a: "join", code: bad }, { a: "create", code: bad }, { a: "__proto__" }, { a: "constructor" }, { a: bad }, "{", "{}", "|", "0|", "", "x".repeat(20_000),
    Buffer.alloc(0), Buffer.alloc(1), Buffer.alloc(9000),
  ];
  for (const m of messages) {
    const p = await Player.open("Bad", "10.0.1." + messages.indexOf(m));
    p.do({ a: "create", public: true });
    p.do(m);
    p.do({ a: "leave" });
    await new Promise((r) => setTimeout(r, 10));
    p.ws.terminate();
  }
  const big = await Player.open("Big", "10.0.2.1");
  big.do("x".repeat(100_000));
  await closed(big);
  await alive();
});

test("one address cannot take all places", async () => {
  const results = await Promise.allSettled(Array.from({ length: 60 }, (_, i) => Player.open(`F${i}`, "10.0.3.1")));
  const open = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
  assert.equal(open.length, 15);
  await alive(); // others still get in
  for (const p of open.slice(0, 5)) {
    p.do({ a: "create", public: true });
    await p.next((m) => m.a === "created" || m.a === "error");
  }
  open[5].do({ a: "create", public: true });
  assert.match((await open[5].answer("error")).error, /full/);
  open.forEach((p) => p.ws.close());
  await assert.rejects(Player.open("Again", "10.0.3.1"), /429/);
});

test("addresses of one IPv6 network count together", async () => {
  const results = await Promise.allSettled(Array.from({ length: 30 }, (_, i) => Player.open(`V${i}`, `2001:db8:1:2::${i + 1}`)));
  const open = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
  assert.equal(open.length, 15);
  open.forEach((p) => p.ws.close());
});

test("a player who floods is thrown out, a normal match goes on", async () => {
  const [host, guest, flood] = await Promise.all([Player.open("Host", "10.0.4.1"), Player.open("Guest", "10.0.4.2"), Player.open("Flood", "10.0.4.3")]);
  host.do({ a: "create", public: false, code: "5555555" });
  await host.answer("created");
  host.do({ a: "started", map: 0, mode: 0 });
  for (const p of [guest, flood]) {
    p.do({ a: "join", code: "5555555" });
    await p.answer("joined");
    p.do({ a: "playing" });
  }
  // a real match: 15 texts and 15 movement messages a second
  let sent = 0;
  const match = setInterval(() => (sent++, host.do("0|[]"), host.do(Buffer.alloc(320)), guest.do("[]"), guest.do(Buffer.alloc(16))), 66);
  const gone = closed(flood);
  for (let i = 0; i < 5000 && flood.ws.readyState === 1; i++) flood.do("[]");
  assert.ok(await gone);
  await host.answer("left");
  await new Promise((r) => setTimeout(r, 6000));
  clearInterval(match);
  assert.equal(host.ws.readyState, 1);
  assert.equal(guest.ws.readyState, 1);
  assert.ok(guest.got.filter((m) => m.bin).length > sent - 5);
  [host, guest].forEach((p) => p.ws.close());
});
