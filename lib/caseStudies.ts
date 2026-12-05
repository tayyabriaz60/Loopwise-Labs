export type Metric = { label: string; value: string };

export type CaseStudy = {
  slug: string;
  title: string;
  category: "Data science" | "AI automation" | "DevOps";
  client: string;
  summary: string;
  challenge: string;
  approach: string[];
  metrics: Metric[];
};

// SAMPLE CONTENT. Client names and metrics are placeholders ("[X]").
// Replace with real, approved client stories before publishing.
export const caseStudies: CaseStudy[] = [
  {
    slug: "demand-forecasting",
    title: "Demand forecasting that cut stockouts",
    category: "Data science",
    client: "[Client name] · E-commerce",
    summary:
      "A forecasting model that turns sales history into weekly demand predictions the buying team acts on.",
    challenge:
      "Buyers ordered stock from spreadsheets and gut feel, which caused frequent stockouts on fast sellers and excess inventory on slow ones.",
    approach: [
      "Cleaned and combined two years of sales, promotion and seasonality data.",
      "Trained and back-tested a forecasting model against the team's current process.",
      "Pushed weekly forecasts into the purchasing tool with an accuracy dashboard.",
    ],
    metrics: [
      { label: "Forecast error reduction", value: "[X]%" },
      { label: "Stockout rate drop", value: "[X]%" },
      { label: "Time to weekly plan", value: "[X] hrs → [X] hrs" },
    ],
  },
  {
    slug: "workflow-automation",
    title: "Manual reporting replaced with an automated workflow",
    category: "AI automation",
    client: "[Client name] · Operations",
    summary:
      "An automation that reads incoming requests, classifies them and routes each one to the right team.",
    challenge:
      "Staff spent most of each day copying requests between inboxes, spreadsheets and internal tools.",
    approach: [
      "Mapped the existing request flow and the decisions people made at each step.",
      "Built an AI classifier with a human review step for low-confidence cases.",
      "Connected the workflow to the existing ticketing and reporting tools.",
    ],
    metrics: [
      { label: "Manual hours saved per week", value: "[X]" },
      { label: "Requests auto-routed", value: "[X]%" },
      { label: "Average response time", value: "[X] hrs → [X] min" },
    ],
  },
  {
    slug: "deployment-pipeline",
    title: "Release pipeline that ships safely every day",
    category: "DevOps",
    client: "[Client name] · SaaS startup",
    summary:
      "A CI/CD pipeline with automated tests, staged rollouts and monitoring, so the team can release without fear.",
    challenge:
      "Releases were manual, took days to coordinate and often caused production incidents that needed rollbacks.",
    approach: [
      "Set up CI with automated tests and environment-specific builds.",
      "Added staged rollouts with automatic rollback on error-rate spikes.",
      "Installed monitoring and alerts with a runbook for on-call engineers.",
    ],
    metrics: [
      { label: "Release frequency", value: "[X] per month → daily" },
      { label: "Change failure rate", value: "[X]% → [X]%" },
      { label: "Time to recover", value: "[X] hrs → [X] min" },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
