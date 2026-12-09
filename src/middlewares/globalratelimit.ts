import { rateLimit } from "express-rate-limit";

const globalRatelimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: {
    msg: "Too many requests, please try again later.",
  },
  skipSuccessfulRequests: true,
  skipFailedRequests: false,
  standardHeaders: true,
  legacyHeaders: false,
});

export default globalRatelimit;
