import { test, expect, describe, beforeAll } from "bun:test";

// Helper function to wait for server to be ready
async function waitForServer(url: string, maxAttempts = 30, delay = 1000) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return true;
    } catch (error) {
      // Server not ready yet, wait and retry
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
  throw new Error(`Server not ready after ${maxAttempts} attempts`);
}

beforeAll(async () => {
  // Wait for server to be ready
  await waitForServer("http://localhost:3000/api/health");
});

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
