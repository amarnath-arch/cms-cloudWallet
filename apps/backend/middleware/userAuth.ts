import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export default function userAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      res.status(411).json({
        error: "Token not provided",
      });
    }

    const user = jwt.verify(token ?? "", process.env.JWT_SECRET ?? "sec3et");

    req.userId = (user as JwtPayload).userId;
    next();
  } catch (err) {
    res.status(500).json({
      error: err,
    });
  }
}
