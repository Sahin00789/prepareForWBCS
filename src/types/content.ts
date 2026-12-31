export type TopicStatus = "ready" | "coming-soon";

export interface PYQQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  examTag: string;
  year: string;
  sourceNote: string;
  explanation: string;
  difficulty: "Easy" | "Moderate" | "High-Yield";
}

export interface TimelineEvent {
  period: string;
  title: string;
  detail: string;
}

export interface KeyFact {
  label: string;
  value: string;
  hint?: string;
}

export interface ComparisonRow {
  site: string;
  river: string;
  state: string;
  excavator: string;
  majorFinds: string;
}

export interface TopicSection {
  id: string;
  heading: string;
  badge?: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  highlightBox?: {
    title: string;
    content: string;
    tone?: "exam" | "tip" | "source";
  };
}

export interface TopicFAQ {
  question: string;
  answer: string;
}

export interface Topic {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: TopicStatus;
  readTimeMinutes: number;
  weightage: "Very High" | "High" | "Medium";
  chapterRef: string;
  lastUpdated: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  overview: string;
  quickFacts: KeyFact[];
  timeline?: TimelineEvent[];
  sections: TopicSection[];
  sitesTable?: ComparisonRow[];
  memoryTricks?: { title: string; trick: string }[];
  revisionChecklist?: string[];
  pyqs: PYQQuestion[];
  faqs: TopicFAQ[];
}

export interface Module {
  slug: string;
  title: string;
  description: string;
  topics: Topic[];
}

export interface Subject {
  slug: string;
  title: string;
  description: string;
  icon: "landmark" | "globe" | "scale" | "trending-up" | "flask" | "book";
  status: TopicStatus;
  modules: Module[];
}

export interface Exam {
  slug: string;
  name: string;
  fullName: string;
  shortTag: string;
  description: string;
  conductingBody: string;
  stages: string;
  status: TopicStatus;
  subjects: Subject[];
}
