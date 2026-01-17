import { test, expect, describe } from "bun:test";
import React from "react";

describe("App component", () => {
  test("should be defined", () => {
    const App = require("./App").default;
    expect(App).toBeDefined();
  });

  test("should be a valid React component", () => {
    const App = require("./App").default;
    expect(typeof App).toBe("function");
  });
});
