import express from "express";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./modules/user/user.routes";
import { errorHandler } from "./middleware/error.middleware";
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use("/api/users", userRoutes);

app.use(errorHandler);
export default app;