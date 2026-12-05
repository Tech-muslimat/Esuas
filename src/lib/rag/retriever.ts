import { AgeGroup, LocaleCode, SupportedLanguage } from "@/types/dashboard";
import { getMessages, languageToLocale } from "@/lib/i18n";
import { APPROVED_KNOWLEDGE_DOCS } from "./knowledge-base";
import {
  getReviewNotice,
  LOCALIZED_SUMMARIES,
  LOCALIZED_TOPIC_KEYWORDS,
} from "./multilingual-kb";
import {
  DocumentChunk,
  KnowledgeDocument,
  RagEngineAdapter,
  RagQueryInput,
  RagResponse,
  RetrievalResult,
} from "./types";

/**
 * Modular Local RAG Adapter (Prototype Simulation).
 *
 * Designed so real on-device embeddings / local vector store (e.g., WebGPU/WASM LLM)
 * or an authenticated backend RAG API can replace `retrieve` and `generateResponse`
 * without changing any UI components.
 *
 * NOTE: `isLocalOfflineModelIntegrated` is strictly `false` in this frontend prototype,
 * so UI badges accurately label responses as Simulated Local Demo rather than claiming
 * live offline LLM inference.
 */
class LocalKnowledgeRagAdapter implements RagEngineAdapter {
  readonly isLocalOfflineModelIntegrated = false;
  private chunks: DocumentChunk[];

  constructor(docs: KnowledgeDocument[]) {
    this.chunks = this.ingestAndChunk(docs);
  }

  ingestAndChunk(docs: KnowledgeDocument[]): DocumentChunk[] {
    const out: DocumentChunk[] = [];
    docs.forEach((doc) => {
      const sentences = doc.content.split(/(?<=[.!?])\s+/);
      let buffer = "";
      let part = 1;
      sentences.forEach((sentence) => {
        if ((buffer + " " + sentence).trim().length > 280 && buffer.length > 0) {
          out.push({
            chunkId: `${doc.id}#c${part++}`,
            docId: doc.id,
            title: doc.title,
            sourceDoc: doc.sourceDoc,
            ageScope: doc.ageScope,
            text: buffer.trim(),
            keywords: doc.keywords,
          });
          buffer = sentence;
        } else {
          buffer = `${buffer} ${sentence}`.trim();
        }
      });
      if (buffer.trim()) {
        out.push({
          chunkId: `${doc.id}#c${part}`,
          docId: doc.id,
          title: doc.title,
          sourceDoc: doc.sourceDoc,
          ageScope: doc.ageScope,
          text: buffer.trim(),
          keywords: doc.keywords,
        });
      }
    });
    return out;
  }

  retrieve(query: string, ageGroup: AgeGroup, topK = 2): RetrievalResult {
    const tokens = query
      .toLowerCase()
      .replace(/[^a-z0-9\u1200-\u137F\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 2);

    const eligible = this.chunks.filter(
      (c) => c.ageScope === ageGroup || c.ageScope === "all"
    );

    const scored = eligible
      .map((chunk) => {
        let score = 0;
        const lowerText = `${chunk.title} ${chunk.text}`.toLowerCase();
        tokens.forEach((tok) => {
          if (chunk.keywords.some((k) => tok.includes(k) || k.includes(tok))) {
            score += 3;
          }
          const extraKeywords = LOCALIZED_TOPIC_KEYWORDS[chunk.docId] ?? [];
          if (extraKeywords.some((k) => tok.includes(k) || k.includes(tok))) {
            score += 3;
          }
          if (lowerText.includes(tok)) {
            score += 1;
          }
        });
        if (chunk.ageScope === ageGroup && score > 0) score += 1;
        return { chunk, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    const top = scored.slice(0, topK).map((s) => s.chunk);
    const maxScore = scored[0]?.score ?? 0;

    return {
      chunks: top,
      confidence: Math.min(1, maxScore / 6),
      hasReliableMatch: maxScore >= 2,
    };
  }

  generateResponse(input: RagQueryInput): RagResponse {
    const modeLabel: RagResponse["modeLabel"] = input.isOnline
      ? "Simulated Online Preview"
      : "Simulated Offline RAG";

    const retrieval = this.retrieve(input.query, input.ageGroup, 2);

    const asksSpecificUnverifiedLaw =
      /article\s+\d+|proclamation\s+\d+/i.test(input.query) &&
      !/35|36|564|414|213/i.test(input.query);

    if (!retrieval.hasReliableMatch || asksSpecificUnverifiedLaw) {
      return {
        answerText: buildUnavailableFallback(input.ageGroup, input.language),
        sources: [],
        unavailableNotice: true,
        modeLabel,
      };
    }

    const matchedDocIds = Array.from(new Set(retrieval.chunks.map((c) => c.docId)));
    const matchedDocs = APPROVED_KNOWLEDGE_DOCS.filter((d) => matchedDocIds.includes(d.id));
    const locale = languageToLocale(input.language);

    const body = matchedDocs
      .map((d) => {
        const localized =
          locale !== "en" ? LOCALIZED_SUMMARIES[d.id]?.[locale] : undefined;
        if (localized) return localized;
        return input.simpleLanguageMode ? d.simpleContent : d.content;
      })
      .join(" ");

    const hasLocalized =
      locale === "en" ||
      matchedDocs.some((d) => Boolean(LOCALIZED_SUMMARIES[d.id]?.[locale]));

    const contextNote = input.lessonTitle
      ? ` (${input.lessonTitle})`
      : "";

    const languagePrefix =
      locale !== "en" && !hasLocalized
        ? `[${input.language}] `
        : "";

    const reviewFooter =
      locale !== "en" && hasLocalized ? `\n\n${getReviewNotice(locale)}` : "";

    return {
      answerText: `${languagePrefix}${body}${contextNote}${reviewFooter}`,
      sources: retrieval.chunks.map((c) => ({
        chunkId: c.chunkId,
        title: c.title,
        sourceDoc: c.sourceDoc,
        ageScope: c.ageScope,
      })),
      unavailableNotice: false,
      modeLabel,
    };
  }
}

function buildUnavailableFallback(ageGroup: AgeGroup, language: SupportedLanguage): string {
  const locale: LocaleCode = languageToLocale(language);
  const msgs = getMessages(locale);
  if (locale !== "en") {
    return msgs.aiTutor.unavailableFallback;
  }
  if (ageGroup === "child") {
    return "I don't have a verified story card for that exact question yet! Remember: I am a learning helper, not a grown-up helper. If something makes you feel unsafe or confused, please talk to your parent, guardian, or teacher.";
  }
  if (ageGroup === "adult") {
    return "Reliable verified information for that specific query is not available in the local እሷስ knowledge pack. To avoid inventing legal articles or unverified advice, please consult the Rights & Laws section for reviewed summaries or seek a qualified legal-aid office.";
  }
  return "I don't have a verified lesson card answering that exact question in the local knowledge pack yet. I won't guess or invent legal details—try asking about consent, digital privacy, peer pressure, or check Help & Support if you need trusted guidance.";
}

export const ragEngine: RagEngineAdapter = new LocalKnowledgeRagAdapter(APPROVED_KNOWLEDGE_DOCS);
