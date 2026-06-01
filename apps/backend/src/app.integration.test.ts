import type { Request, Response } from "express";
import { createRequest, createResponse } from "node-mocks-http";
import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("integration: action center API", () => {
  const app = createApp();

  it("returns action center payload with request id header", async () => {
    const response = await executeRequest("GET", "/students/stu_001/action-center");

    expect(response.statusCode).toBe(200);
    expect(response.headers["x-request-id"]).toBeTruthy();
    expect(response.json.student.id).toBe("stu_001");
    expect(response.json.messages.unreadCount).toBeTypeOf("number");
  });

  it("returns not found with request id in body", async () => {
    const response = await executeRequest("GET", "/missing-route");

    expect(response.statusCode).toBe(404);
    expect(response.json.error).toBe("NOT_FOUND");
    expect(response.json.requestId).toBeTruthy();
    expect(response.headers["x-request-id"]).toBe(response.json.requestId);
  });

  function executeRequest(method: string, path: string) {
    const request = createRequest({
      method,
      url: path,
      originalUrl: path,
      path,
      headers: {},
    }) as Request;
    const response = createResponse() as Response;

    return new Promise<{ statusCode: number; headers: Record<string, string>; json: Record<string, unknown> }>((resolve, reject) => {
      app.handle(request, response, (error?: unknown) => {
        if (error) {
          reject(error);
        }
      });

      setImmediate(() => {
        resolve({
          statusCode: response.statusCode,
          headers: normalizeHeaders(response.getHeaders()),
          json: (response as Response & { _getJSONData: () => Record<string, unknown> })._getJSONData(),
        });
      });
    });
  }

  function normalizeHeaders(headers: Record<string, unknown>): Record<string, string> {
    const normalized: Record<string, string> = {};

    for (const [key, value] of Object.entries(headers)) {
      normalized[key.toLowerCase()] = String(value);
    }

    return normalized;
  }
});
