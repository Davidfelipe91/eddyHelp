import { Router } from "express";
import { productControllers } from "../controllers/productController";
import { schemaValidator } from "../middlewares/validatorHandler";
import { createProductSchema } from "../schemas/productSchema";

export const productRouter = Router();

productRouter.get("/", productControllers.getAllProducts);
productRouter.get("/:id", productControllers.getByIdProduct);
productRouter.post(
  "/",
  schemaValidator(createProductSchema, "body"),
  productControllers.createProduct
);
productRouter.put("/:id", productControllers.updateProduct);
productRouter.delete("/:id", productControllers.deleteProduct);
