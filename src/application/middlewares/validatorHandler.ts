import { Request, Response, NextFunction } from "express";

import boom from "@hapi/boom";
import Joi from "joi";

export function schemaValidator(schema: Joi.ObjectSchema, property: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const data = req[property];
    const { error } = schema.validate(data, { abortEarly: false });
    if (error) {
      next(boom.badRequest(error));
    } else {
      next();
    }
  };
}

