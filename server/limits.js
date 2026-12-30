import { createHmac, randomBytes } from "node:crypto";

/** Limits against floods: a normal player stays far below all of them. */
export const MAX_CONNECTIONS = 300;
export const MAX_PER_IP = 15; // friends at home or in one school share an address
export const MAX_CONNECTS_PER_MINUTE = 40; // per address
export const MAX_ROOMS_PER_IP = 3;
export const MAX_WRONG_CODES = 30; // per address in WRONG_CODE_TIME
export const WRONG_CODE_TIME = 10 * 60_000;
/** Render's free plan includes 100 GB a month: no new players for the rest of a day above this. */
export const MAX_BYTES_PER_DAY = 3e9;

/** Allows short bursts, but on average only `perSecond`. */
export class Budget {
  constructor(perSecond, burst) {
    Object.assign(this, { perSecond, burst, left: burst, time: Date.now() });
  }
  take(amount = 1) {
    const now = Date.now();
    this.left = Math.min(this.burst, this.left + ((now - this.time) / 1000) * this.perSecond);
    this.time = now;
    this.left -= amount;
    return this.left >= 0;
  }
}

/** What one player may send. A match needs about 30 small messages a second. */
export const playerBudget = () => ({
  messages: new Budget(80, 400),
  bytes: new Budget(30_000, 200_000),
  commands: new Budget(1, 20),
});

/** Counts per address, forgotten after `time`. */
export class Counter {
  #counts = new Map();
  constructor(time) {
    setInterval(() => this.#counts.clear(), time).unref();
  }
  get = (ip) => this.#counts.get(ip) ?? 0;
  add = (ip) => this.#counts.set(ip, this.get(ip) + 1);
}

const SECRET = randomBytes(32); // new at every start, never leaves the memory

/** Stands for the address of a player in the limits above. The real address is not kept, logged or sent to anybody. */
export const addressOf = (req) => createHmac("sha256", SECRET).update(networkOf(req)).digest("base64");

/** Render sits behind Cloudflare; one IPv6 customer owns a whole /64 network. */
function networkOf(req) {
  const ip = String(req.headers["cf-connecting-ip"] ?? req.socket.remoteAddress);
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [start, end = ""] = ip.split("::");
  const head = start ? start.split(":") : [];
  const tail = end ? end.split(":") : [];
  const zeros = Array(Math.max(0, 8 - head.length - tail.length)).fill("0");
  return [...head, ...zeros, ...tail].slice(0, 4).join(":");
}
