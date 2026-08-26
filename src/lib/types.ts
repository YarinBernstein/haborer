export type Side = "red" | "blue";
export type Verdict = Side | "none";

export interface EvidenceImage {
  name: string;
  mimeType: string;
  /** Base64-encoded data, no data: prefix */
  data: string;
}

export interface JudgeRequest {
  question: string;
  redName: string;
  blueName: string;
  redArgument: string;
  blueArgument: string;
  images: EvidenceImage[];
}

export interface JudgeVerdict {
  /** "none" means neither side gave the judge anything real to work with. */
  winner: Verdict;
  headline: string;
  summary: string;
  winnerPoints: string[];
  loserFlaws: string[];
  closingRemark: string;
}
