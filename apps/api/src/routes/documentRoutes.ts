import { Router } from "express";
import multer from "multer";
import {
  uploadDocument,
  listDocuments,
  getDocument,
  deleteDocument,
  processDocument
} from "../controllers/documentController";

const upload = multer({ storage: multer.memoryStorage() });

export const documentRoutes = Router();

documentRoutes.post("/documents", upload.single("file"), uploadDocument);
documentRoutes.get("/documents", listDocuments);
documentRoutes.get("/documents/:id", getDocument);
documentRoutes.delete("/documents/:id", deleteDocument);
documentRoutes.post("/documents/:id/process", processDocument);
