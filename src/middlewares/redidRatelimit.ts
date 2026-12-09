import { logger } from "../config/logger.js";
import { client } from "../config/redis.js";
import { Request, Response, NextFunction } from "express";

export const rateLimit = async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const ip: string | undefined = req.ip;
    const key: string = `rate_limit:${ip}`;

    const limit: number = 10;
    const window: number = 60;

    const count : number = await client.incr(key);

    if (count === 1) {
      await client.expire(key, window);
    }

    if (count > limit) {
      logger.warn("ratelimit is exceeded , please wait for some time");
      return res.status(429).json({
        message: "please wait for some time , ratelimit is exceeded",
        success: false,
      });
    }

    next();

  } catch (error) {
    if (error instanceof Error) {
      logger.error(error.message);
    } else {
      logger.error(error);
    }
    return res.status(500).json({
      message: "server error from backend",
      success: false,
    });
  }
};

