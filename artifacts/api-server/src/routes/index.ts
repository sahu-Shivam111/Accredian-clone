import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import programsRouter from "./programs";
import testimonialsRouter from "./testimonials";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(programsRouter);
router.use(testimonialsRouter);
router.use(statsRouter);

export default router;
