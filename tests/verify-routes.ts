import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";

import app from "../app.js";

const startTestServer = async () => {
  const server = app.listen(0);

  await new Promise<void>((resolve, reject) => {
    server.once("listening", () => resolve());
    server.once("error", reject);
  });

  const { port } = server.address() as AddressInfo;

  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: async () => {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });
    },
  };
};

const run = async () => {
  const server = await startTestServer();

  try {
    const rootResponse = await fetch(`${server.baseUrl}/`);
    assert.equal(rootResponse.status, 200);
    assert.equal(await rootResponse.text(), "Hello from TypeScript + Express!");

    const registerResponse = await fetch(`${server.baseUrl}/api/v1/auth/register`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({}),
    });
    assert.equal(registerResponse.status, 400);

    const loginResponse = await fetch(`${server.baseUrl}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({}),
    });
    assert.equal(loginResponse.status, 400);

    const usersResponse = await fetch(`${server.baseUrl}/api/v1/users`);
    assert.equal(usersResponse.status, 401);
    assert.equal(
      ((await usersResponse.json()) as { message: string }).message,
      "Authorization header is required",
    );

    const cinemaResponse = await fetch(`${server.baseUrl}/api/v1/cinema`);
    assert.equal(cinemaResponse.status, 401);
    assert.equal(
      ((await cinemaResponse.json()) as { message: string }).message,
      "Authorization header is required",
    );

    console.log("Route verification passed");
  } finally {
    await server.close();
  }
};

void run();
