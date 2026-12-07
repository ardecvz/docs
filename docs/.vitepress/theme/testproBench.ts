// Eval bench results: geometric mean speed-up of 3 trials per app and arm.
// Shared by the TestPro page and the TestPro card on the landing page.
export const benchResults = [
  { app: 'Mastodon (models)', alone: 3.74, pro: 5.10 },
  { app: 'Mastodon (requests)', alone: 2.39, pro: 2.63 },
  { app: 'Discourse (jobs and integrity)', alone: 2.29, pro: 2.80 },
  { app: 'Forem (models)', alone: 1.50, pro: 2.18 },
  { app: 'Forem (admin requests)', alone: 1.96, pro: 3.14 },
  { app: 'Forem (system specs)', alone: 2.21, pro: 3.42 },
  { app: 'Redmine 7 (Rails 8.1, unit tests)', alone: 2.11, pro: 3.56 },
  { app: 'Redmine 5 (Rails 6.1, unit tests)', alone: 1.20, pro: 1.65 },
  { app: 'Lobsters (whole suite)', alone: 1.17, pro: 1.42 },
  { app: 'Consul (models)', alone: 1.71, pro: 2.11 },
  { app: 'HCB (models)', alone: 1.41, pro: 2.33 },
  { app: 'Evil Martians CRM (whole suite)', alone: 2.95, pro: 5.01 },
]

export const medianOf = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b)
  const half = sorted.length / 2
  return sorted.length % 2 ? sorted[Math.floor(half)] : (sorted[half - 1] + sorted[half]) / 2
}
export const times = (value: number, digits = 2) => `${value.toFixed(digits)}x`

export const speedups = {
  alone: benchResults.map((result) => result.alone),
  pro: benchResults.map((result) => result.pro),
}
export const ahead = benchResults.filter((result) => result.pro > result.alone)
