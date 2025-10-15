import { NextFunction, Request, Response } from "express";
import { productServices } from "../../domain/services/productService";
import { Product } from "../../domain/models/productModel";

const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    res.send(await productServices.readProducts());
  } catch (error) {
    next(error);
  }
};

const getByIdProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = Number(req.params.id);
    res.send(await productServices.readProduct(productId));
  } catch (error) {
    next(error);
  }
};

const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productData: Product = req.body;
    res.send(await productServices.createProduct(productData));
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = Number(req.params.id);
    const productData: Product = req.body;
    res.send(await productServices.updateProduct(productId, productData));
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = Number(req.params.id);
    res.send(await productServices.deleteProduct(productId));
  } catch (error) {
    next(error);
  }
};

export const productControllers = {
  getAllProducts,
  getByIdProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
