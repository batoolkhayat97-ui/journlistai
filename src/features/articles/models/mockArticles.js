import { currentMockJournalistId } from '../../../app/mockWorkspace.js'
import { mockPublishedArticles } from './mockPublishedArticles.js'

const mockDrafts = [
  {
    id: 'mock-draft-grid-storage',
    title: 'Grid Storage Auctions in Northern Europe',
    summary: 'A sample draft on how capacity auctions shape battery storage investment and grid resilience.',
    category: 'energy',
    createdAt: '2025-10-16',
    updatedAt: '2025-10-28',
  },
  {
    id: 'mock-draft-ai-disclosure',
    title: 'Cross-Border AI Disclosure Rules',
    summary: 'A sample draft comparing disclosure rules for automated systems across jurisdictions.',
    category: 'policy',
    createdAt: '2025-10-22',
    updatedAt: '2025-10-26',
  },
  {
    id: 'mock-draft-rail-freight',
    title: 'Electrifying Regional Freight Rail',
    summary: 'A sample draft on the infrastructure needed to electrify regional freight corridors.',
    category: 'transit',
    createdAt: '2025-10-08',
    updatedAt: '2025-10-25',
  },
]

export const mockArticles = [
  // The original fixtures only supplied publication dates.
  ...mockPublishedArticles.map((article) => ({
    ...article,
    authorId: currentMockJournalistId,
    status: 'published',
    createdAt: article.publishedAt,
    updatedAt: article.publishedAt,
  })),
  ...mockDrafts.map((article) => ({ ...article, authorId: currentMockJournalistId, status: 'draft' })),
]
