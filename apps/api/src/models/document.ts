export interface DocumentRecord {
  id: string;
  fileName: string;
  contentType: string;
  blobPath: string;
  uploadedBy: string;
  uploadedAt: string;
  status: "uploaded" | "processing" | "completed" | "failed";
  summary?: string;
  tags?: string[];
  textExtracted?: boolean;
}
