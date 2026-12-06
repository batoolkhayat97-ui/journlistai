import { mockArticles } from '../models/mockNews.js'

/**
 * @typedef {{ id: string, name: string, summary?: string, url?: string, domain?: string }} EvidenceSource
 * @typedef {{ articleId: string, status: 'loading' | 'error', simulated: boolean } |
 *   { articleId: string, status: 'completed', verdict: string, reliabilityScore: number | null,
 *     explanation: string, evidenceSources: EvidenceSource[], checkedAt: string, simulated: boolean }} FactCheckResult
 */

export function getDemoNews() {
  return mockArticles.map((article) => ({ ...article }))
}

export async function refreshDemoNews() {
  return getDemoNews()
}

// FR10: Simulate request completion without checking claims or retrieving evidence.
/** @returns {Promise<FactCheckResult>} */
export async function requestDemoFactCheck(articleId) {
  if (!mockArticles.some((article) => article.id === articleId)) {
    throw new Error('Unknown demo article')
  }

  await new Promise((resolve) => setTimeout(resolve, 600))
  return {
    articleId,
    status: 'completed',
    verdict: 'Not Verified',
    reliabilityScore: null,
    explanation: 'No actual AI verification has been performed.',
    evidenceSources: [],
    checkedAt: new Date().toISOString(),
    simulated: true,
  }
}

export const demoNewsServices = {
  readInitialFeed: getDemoNews,
  refreshFeed: refreshDemoNews,
  checkArticle: requestDemoFactCheck,
}
