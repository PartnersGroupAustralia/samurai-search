export const KINDS = [
  "document",
  "note",
  "mail",
  "photo",
  "code",
  "music",
  "calendar",
  "app",
  "download",
] as const;

export type Kind = (typeof KINDS)[number];
export type ItemSource = "dojo" | "laptop";

export type SearchItem = {
  id: string;
  title: string;
  kind: Kind;
  path: string;
  modified: string;
  excerpt: string;
  body: string;
  tags: string[];
  source: ItemSource;
  pinned?: boolean;
};

export type RankedItem = SearchItem & {
  score: number;
  reason: string;
  snippet: string;
  highlights: string[];
};

export type KindFilter = "all" | "laptop" | "pinned" | Kind;

export type DateFilter = "any" | "week" | "month" | "year";

export type VoiceCommand =
  | { type: "search"; query: string }
  | { type: "open" }
  | { type: "copy" }
  | { type: "summarize" }
  | { type: "pin" }
  | { type: "clear" };
