import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { healthRoutes } from "./routes/healthRoutes";
import { documentRoutes } from "./routes/documentRoutes";
import { aiRoutes } from "./routes/aiRoutes";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use(healthRoutes);
app.use(documentRoutes);
app.use(aiRoutes);

app.use(errorHandler);
