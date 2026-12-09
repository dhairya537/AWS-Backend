import { Router, Request, Response } from "express";

const route = Router();

route.get("/", (req: Request, res: Response) => {
  res.send("home page this is my new commit");
});

route.get("/about", (req: Request, res: Response) => {
  res.send("about page started");
});

route.get("/contact", (req: Request, res: Response) => {
  res.send("<h1>Hello Contact Page</h1");
});

export default route;
