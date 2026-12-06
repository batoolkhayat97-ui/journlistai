import { writerPath } from '../../../../routes/writerPaths.js'

export const writerTo = writerPath

export const quickActions = [
  {
    title: 'createArticleWithAI',
    description: 'draftAStoryWithTheAI',
    icon: 'auto_fix_high',
    color: 'bg-lavender text-violet-ink',
    label: 'launchAssistant',
    to: writerTo,
  },
  {
    title: 'exploreTrendingNews',
    description: 'browseSampleStoriesAndEmergingTopics',
    icon: 'trending_up',
    color: 'bg-mint text-mint-ink',
    label: 'browseFeeds',
    to: '/trending',
  },
  {
    title: 'factCheckNews',
    description: 'tryASimulatedFactCheckOn',
    icon: 'fact_check',
    color: 'bg-mint text-mint-ink',
    label: 'openFactCheck',
    to: '/trending',
  },
  {
    title: 'trustedBannedSources',
    description: 'manageTrustedAndBannedSourcesIn',
    icon: 'folder_managed',
    color: 'bg-surface-high text-ink',
    label: 'manageDirectory',
    to: '/sources',
  },
]
