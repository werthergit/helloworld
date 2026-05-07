import { describe, it, expect, beforeAll, afterAll } from "bun:test";
import type { Server } from "bun";

let server: Server;

beforeAll(async () => {
  const mod = await import("./index");
  server = mod.server;
});

afterAll(() => {
  server.stop();
});

describe("Hello World server", () => {
  it("returns 200 on GET /", async () => {
    const res = await fetch("http://localhost:8086/");
    expect(res.status).toBe(200);
  });

  it("returns HTML content type", async () => {
    const res = await fetch("http://localhost:8086/");
    expect(res.headers.get("content-type")).toContain("text/html");
  });

  it("body contains Hello World", async () => {
    const res = await fetch("http://localhost:8086/");
    const text = await res.text();
    expect(text).toContain("Hello World");
  });
});
