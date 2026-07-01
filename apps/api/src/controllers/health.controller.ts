import type { Request, Response, NextFunction } from "express";
import { getHealthStatus } from "../services/health.service.js";
import { sendSuccess } from "../utils/response.js";

export async function healthCheck(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const health = await getHealthStatus();
    sendSuccess(res, health);
  } catch (error) {
    next(error);
  }
}
