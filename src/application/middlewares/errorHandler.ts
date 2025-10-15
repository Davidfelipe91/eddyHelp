import { Boom } from "@hapi/boom";
import { Request, Response, NextFunction } from "express";

function boomErrorHandler(
  err: Boom,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err.isBoom) {
    const { output } = err;
    res.status(output.statusCode).json(output.payload);
  } else {
    next(err);
  }
}

function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  res.status(500).json({
    message: err.message,
    stack: err.stack,
  });
}

export const errorHandlers = {
  boomErrorHandler,
  errorHandler,
};
