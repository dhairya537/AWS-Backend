import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";
import cookieParser from "cookie-parser";
import flash from "connect-flash";
import hpp from "hpp";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import { env } from "./config/env.js";
import { ErrorStatus } from "./types/express.types.js";
import { error } from "./middlewares/error.js";
import globalRatelimit from "./middlewares/globalratelimit.js";
import { RedisStore } from "connect-redis";
import { client } from "./config/redis.js";
import { csrfSynchronisedProtection } from "./config/csrf.js";
import route from "./routers/routes.js";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { schema } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolvers.js";

const app = express();

const filepath = fileURLToPath(import.meta.url);
const dirname = path.dirname(filepath);

if (env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

app.use(
  cors({
    origin: ["http://localhost:5734", "https://studio.apollographql.com"],
    credentials: true,
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(hpp());

app.use(
  compression({
    threshold: 1024,
    level: 6,
  }),
);

app.set("view engine", "ejs");
app.set("views", path.join(dirname, "views"));
app.use(express.static(path.join(dirname, "public")));
app.use(cookieParser());
app.use(globalRatelimit);

const store = new RedisStore({
  client,
});

app.use(
  session({
    store,
    secret: env.SESSION_SECRET,
    saveUninitialized: false,
    resave: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: env.NODE_ENV === "production",
      maxAge: 15 * 60 * 1000,
      priority: "high",
    },
  }),
);

app.use(flash());

app.use("/", route);

const server = new ApolloServer({
  typeDefs: schema,
  resolvers,
  introspection: true,
  csrfPrevention: false,
});

await server.start();
app.use("/graphql", expressMiddleware(server));

app.use((req: Request, res: Response, next: NextFunction) => {
  const err: ErrorStatus = new Error("Route not found");
  err.statusCode = 404;
  next(err);
});
app.use(error);

export default app;
