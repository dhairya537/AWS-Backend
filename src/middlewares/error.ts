import { Request, Response, ErrorRequestHandler, NextFunction } from "express";
import { ErrorStatus } from "../types/express.types.js";
import { logger } from "../config/logger.js";

export const error: ErrorRequestHandler = (
  err: ErrorStatus,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const message: string = err.message || "invalid error from backend";
    const statuscode: number = err.statusCode || 500;
    return res.status(statuscode).json({
      message,
      statuscode,
      success: false,
    });
  } catch (error) {
    if (error instanceof Error) {
      logger.error("something went wrong");
      return res.status(500).json({
        message: "something went wrong",
        success: false,
      });
    }
  }
};
