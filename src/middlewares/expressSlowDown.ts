import { slowDown } from "express-slow-down";
import { Request } from "express";
import { ipKeyGenerator } from "express-rate-limit";

const speedlimiter = slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 5,
  delayMs: (hits) => (hits - 5) * 500,
  maxDelayMs: 1000,
  skipSuccessfulRequests: true,
  skipFailedRequests: false,
  keyGenerator: (req: Request) => {
    const email: string | undefined = String(req.body.email || "unknown")
      .toLowerCase()
      .trim();
    const ip: string | undefined = ipKeyGenerator(req.ip || "unknown");
    return `${email} - ${ip}`;
  },
});

export default speedlimiter;
