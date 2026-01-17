import { test, expect, describe } from "bun:test";

describe("Health endpoint", () => {
  test("should respond with health status", async () => {
    const response = await fetch("http://localhost:3000/api/health");
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.status).toBe("ok");
    expect(data.timestamp).toBeDefined();
    expect(data.version).toBeDefined();
  });
});

describe("Example API endpoint", () => {
  test("should respond with example message", async () => {
    const response = await fetch("http://localhost:3000/api/example");
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.message).toBe("Hello from the API!");
  });
});

describe("Unknown API endpoint", () => {
  test("should return 404 for unknown endpoints", async () => {
    const response = await fetch("http://localhost:3000/api/unknown");
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data.error).toBe("Not found");
  });
});
