import { afterEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import chatRoutes from "../routes/chat.js";
import ThreadModel from "../model/model.js";

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use("/api/v1", chatRoutes);
  return app;
}

async function request(app, path, options = {}) {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
    const body = await res.json();
    return { status: res.status, body };
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

describe("chat routes", () => {
  afterEach(() => {
    mock.restoreAll();
  });

  it("POST /api/v1/chat returns 400 when threadId or message is missing", async () => {
    const app = createTestApp();
    const res = await request(app, "/api/v1/chat", {
      method: "POST",
      body: JSON.stringify({ threadId: "t1" }),
    });

    assert.equal(res.status, 400);
    assert.deepEqual(res.body, { message: "not found" });
  });

  it("GET /api/v1/thread returns threads sorted by updatedAt", async () => {
    const fakeThreads = [{ threadId: "t1", title: "Hello" }];
    mock.method(ThreadModel, "find", () => ({
      sort: async () => fakeThreads,
    }));

    const app = createTestApp();
    const res = await request(app, "/api/v1/thread");

    assert.equal(res.status, 200);
    assert.deepEqual(res.body, fakeThreads);
  });

  it("GET /api/v1/thread/:threadId returns 404 when thread does not exist", async () => {
    mock.method(ThreadModel, "findOne", async () => null);

    const app = createTestApp();
    const res = await request(app, "/api/v1/thread/missing-id");

    assert.equal(res.status, 404);
    assert.deepEqual(res.body, { message: "Thread not found" });
  });

  it("DELETE /api/v1/thread/:threadId returns 200 when thread is deleted", async () => {
    mock.method(ThreadModel, "findOneAndDelete", async () => ({
      threadId: "t1",
    }));

    const app = createTestApp();
    const res = await request(app, "/api/v1/thread/t1", {
      method: "DELETE",
    });

    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { message: "Thread deleted successfully" });
  });
});
