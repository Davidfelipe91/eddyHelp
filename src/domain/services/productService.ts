import  Boom  from "@hapi/boom";
import { Product } from "../models/productModel";

const createProduct = async (data: Product) => {
  const newProduct: Product = data;
  const result = await new Promise((resolve) =>
    setTimeout(() => {
      resolve(newProduct);
    }, 500)
  );
  return result;
};

const readProducts = async () => {
  const result = await new Promise((resolve) =>
    setTimeout(() => {
      resolve(`Read products`);
    }, 500)
  );

  throw new Error("Database connection error");
  return result;
};

const readProduct = async (id: number) => {
  const result = await new Promise((resolve) =>
    setTimeout(() => {
      resolve(`Read product ${id}`);
    }, 500)
  );
  console.log('result0');
  throw Boom.notFound('product not found');
  return result;
};

const updateProduct = async (id: number, data: Product) => {
  const result = await new Promise((resolve) =>
    setTimeout(() => {
      resolve(`Update product`);
    }, 500)
  );
  return result;
};

const deleteProduct = async (id: number) => {
  const result = await new Promise((resolve) =>
    setTimeout(() => {
      resolve(`Delete product`);
    }, 500)
  );
  return result;
};

export const productServices = {
  createProduct,
  readProduct,
  readProducts,
  updateProduct,
  deleteProduct,
};
