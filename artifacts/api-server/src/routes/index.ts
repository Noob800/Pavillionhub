import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import categoriesRouter from "./categories";
import searchRouter from "./search";
import cartRouter from "./cart";
import ordersRouter from "./orders";
import customersRouter from "./customers";
import quotationsRouter from "./quotations";
import inventoryRouter from "./inventory";
import promotionsRouter from "./promotions";
import reviewsRouter from "./reviews";
import analyticsRouter from "./analytics";
import posRouter from "./pos";
import aiRouter from "./ai";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(categoriesRouter);
router.use(searchRouter);
router.use(cartRouter);
router.use(ordersRouter);
router.use(customersRouter);
router.use(quotationsRouter);
router.use(inventoryRouter);
router.use(promotionsRouter);
router.use(reviewsRouter);
router.use(analyticsRouter);
router.use(posRouter);
router.use(aiRouter);

export default router;
