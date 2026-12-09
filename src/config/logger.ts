import pino from "pino";
import { env } from "./env.js";

export const logger = pino({
  base: null,
  level: env.NODE_ENV === "production" ? "info" : "debug",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "req.headers[x-csrf-token]",
      "req.headers['proxy-authorization']",
      "req.headers[x-api-key]",
      "req.headers['proxy-authorization']",
      "req.headers['x-access-token']",
      "req.body.token",
      "req.body.password",
      "req.body.oldpassword",
      "req.body.newpassword",
      "req.body.confirmpassword",
      "req.body.currentPassword",
      "req.body.otp",
      "req.body.resetOtp",
      "req.body.resendOtp",
      "req.body.verificationToken",
      "req.body.secret",
      "req.body.accesstoken",
      "req.body.refreshtoken",
      "req.body.accessToken",
      "req.body.refreshToken",
      "req.body.clientSecret",
      "req.body.resetsecret",
      "req.body.email",
      "req.body.phone",
    ],
  },
  transport:
    env.NODE_ENV !== "production"
      ? {
          target: "pino-pretty",
          options: {
            translateTime: "SYS:standard",
            colorize: true,
            ignore: "pid,hostname,req,res",
          },
        }
      : undefined,
});
