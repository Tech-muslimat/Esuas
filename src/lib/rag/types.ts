import { AgeGroup, RagSourceCitation, SupportedLanguage } from "@/types/dashboard";

export interface KnowledgeDocument {
  id: string;
  title: string;
  sourceDoc: string;
  ageScope: AgeGroup | "all";
  keywords: string[];
  content: string;
  simpleContent: string;
  verifiedEducational: boolean;
}

export interface DocumentChunk {
  chunkId: string;
  docId: string;
  title: string;
  sourceDoc: string;
  ageScope: AgeGroup | "all";
  text: string;
  keywords: string[];
}

export interface RetrievalResult {
  chunks: DocumentChunk[];
  confidence: number;
  hasReliableMatch: boolean;
}

export interface RagQueryInput {
  query: string;
  ageGroup: AgeGroup;
  language: SupportedLanguage;
  lessonTitle?: string;
  simpleLanguageMode?: boolean;
  isOnline: boolean;
}

export interface RagResponse {
  answerText: string;
  sources: RagSourceCitation[];
  unavailableNotice: boolean;
  modeLabel: "Simulated Offline RAG" | "Simulated Online Preview";
}

export interface RagEngineAdapter {
  readonly isLocalOfflineModelIntegrated: boolean;
  ingestAndChunk(docs: KnowledgeDocument[]): DocumentChunk[];
  retrieve(query: string, ageGroup: AgeGroup, topK?: number): RetrievalResult;
  generateResponse(input: RagQueryInput): RagResponse;
}
