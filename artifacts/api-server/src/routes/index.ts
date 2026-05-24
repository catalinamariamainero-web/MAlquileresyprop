import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookedDatesRouter from "./bookedDates";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookedDatesRouter);

export default router;
