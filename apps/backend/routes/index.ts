import { Router } from "Express";
import userRouter from "./user/user";

const indexRouter = Router();

indexRouter.use("/user", userRouter);

export default indexRouter;
