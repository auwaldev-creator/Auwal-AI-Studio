import { Router, type IRouter } from "express";
import healthRouter from "./health";
import chatRouter from "./chat/index";
import submissionsRouter from "./submissions/index";
import adminRouter from "./admin/index";
import cvRouter from "./cv/index";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/chat", chatRouter);
router.use("/submissions", submissionsRouter);
router.use("/admin", adminRouter);
router.use("/cv", cvRouter);

export default router;
