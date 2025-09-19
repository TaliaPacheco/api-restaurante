import { Router } from "express";

import { tablesSessionsRoutes } from "./tableSessionsRoutes";
import { productsRoutes } from "./productsRoutes";
import { tablesRoutes } from "./tableRoutes";
import { ordersRoutes } from "./orderRoutes";

const routes = Router()
routes.use("/tables-sessions", tablesSessionsRoutes)
routes.use("/products", productsRoutes)
routes.use("/tables", tablesRoutes)
routes.use("/orders", ordersRoutes)

export { routes}
