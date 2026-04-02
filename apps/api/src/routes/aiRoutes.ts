import { Router } from "express";
import { summarizeDocument, askDocumentQuestion } from "../controllers/aiController";

export const aiRoutes = Router();

aiRoutes.post("/documents/:id/summarize", summarizeDocument);
aiRoutes.post("/documents/:id/ask", askDocumentQuestion);
