import { Router } from "express";

import { OrdersController } from "@/controller/ordersController";

const ordersRoutes = Router()
const ordersController = new OrdersController()

ordersRoutes.post("/", ordersController.create)
ordersRoutes.get("/table-session/:table_session_id", ordersController.index)
ordersRoutes.get("/table-session/:able_session_id/total", ordersController.show)

export { ordersRoutes }