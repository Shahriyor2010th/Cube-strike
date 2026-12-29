import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";
import WebSocket from "ws";

const PORT = 8799;
let server;

/** A small player: commands, and waiting for the next message of a kind. */
class Player {
  got = [];
  static async open(name) {
    const p = new Player();
    p.ws = new WebSocket(`ws://localhost:${PORT}`);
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
  host.ws.close();
  assert.equal((await guest.answer("closed")).reason, "The host left the room");
  guest.ws.close();
});

test("public room: list, messages, new host", async () => {
  const [a, b, c] = await Promise.all(["Ann", "Bob", "Cid"].map(Player.open));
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
