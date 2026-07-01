import type { ApiResponse } from "@explorex/shared";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public isOperational = true
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function sendSuccess<T>(res: import("express").Response, data: T, statusCode = 200): void {
  const body: ApiResponse<T> = { success: true, data };
  res.status(statusCode).json(body);
}

export function sendError(
  res: import("express").Response,
  message: string,
  statusCode = 500
): void {
  const body: ApiResponse = { success: false, error: message };
  res.status(statusCode).json(body);
}
