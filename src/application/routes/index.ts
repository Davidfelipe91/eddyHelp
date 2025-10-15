import { Router } from "express";

import usersRoutes from "./../../domain/models/users/routes";
import { productRouter } from "./productRoute";

export const router = Router();

router.use("/products", productRouter);
router.use("/users", usersRoutes);