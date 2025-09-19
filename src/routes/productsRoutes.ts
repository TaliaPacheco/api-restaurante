import { ProductController } from "@/controller/productsController";
import { Router } from "express";

const productsRoutes = Router()
const ProductsController = new ProductController()

productsRoutes.get("/", ProductsController.index)
productsRoutes.post("/", ProductsController.create)
productsRoutes.put("/:id", ProductsController.updated)
productsRoutes.delete("/:id", ProductsController.remove)


export { productsRoutes }