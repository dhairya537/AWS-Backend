import { Router, Request, Response } from "express";

const route = Router();

route.get("/", (req: Request, res: Response) => {
  res.send("home page");
});

route.get("/about", (req: Request, res: Response) => {
  res.send("about page");
});

route.get("/contact", (req: Request, res: Response) => {
  res.send("contact page");
});

export default route;
