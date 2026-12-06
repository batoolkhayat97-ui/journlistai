export const workflowPanels = [
  {
    title: 'aIWritingAssistant',
    icon: 'auto_awesome',
    placement: 'xl:col-start-1 xl:row-start-1',
    rows: [
      ['storyBrief', 'exploreHowAProposedTransitRoute'],
      ['draftOutline', 'routeChangesPublicFeedbackAndNext'],
    ],
  },
  {
    id: 'article-editor',
    title: 'articleEditor',
    icon: 'edit_document',
    placement: 'xl:col-start-3 xl:row-start-1',
    rows: [
      ['draftHeadline', 'cityConsidersNewTransitRoute'],
      ['editorialNote', 'addContextFromThePublicHearing'],
    ],
  },
  {
    id: 'fact-checking',
    title: 'factChecking',
    icon: 'fact_check',
    placement: 'xl:col-start-1 xl:row-start-3',
    mint: true,
    rows: [
      ['claimToCheck', 'theProposalIncludesThreeNewStops'],
      ['followUp', 'compareWithTheRouteMapAnd'],
    ],
  },
  {
    id: 'trusted-sources',
    title: 'trustedSources',
    icon: 'shield',
    placement: 'xl:col-start-2 xl:row-start-3 xl:self-end',
    mint: true,
    rows: [
      ['cityTransportDepartment', 'publicRouteProposal'],
      ['transitAdvisoryCommittee', 'publicMeetingMinutes'],
    ],
  },
  {
    id: 'citation-tools',
    title: 'citationsAndReferences',
    icon: 'menu_book',
    placement: 'xl:col-start-3 xl:row-start-3',
    rows: [
      ['01RouteProposal', 'cityTransportDepartment'],
      ['02MeetingMinutes', 'transitAdvisoryCommittee'],
    ],
  },
]

export const workflowSteps = [
  { icon: 'travel_explore', title: 'discoverResearch', description: 'findTrendingStoriesGatherReportingMaterial' },
  { icon: 'edit_note', title: 'collaborateDraft', description: 'useAIAssistanceToShapeAn' },
  { icon: 'fact_check', title: 'verifyPublish', description: 'reviewClaimsAndCitationsEditThe' },
]

export const landingFeatures = [
  {
    icon: 'auto_awesome',
    title: 'aIAssistedArticleCreation',
    layout: 'md:col-span-2',
    description: 'developOutlinesDraftArticlesAndRefine',
    rows: [
      ['reportingBrief', 'coverTheProposedTransitRouteAnd'],
      ['draftOutline', 'startWithTheProposalThenAdd'],
    ],
  },
  {
    icon: 'fact_check',
    title: 'intelligentFactChecking',
    mint: true,
    description: 'identifyClaimsThatNeedACloser',
    rows: [
      ['claimToReview', 'theProposalAddsThreeStops'],
      ['referenceMaterial', 'proposedRouteMap'],
    ],
  },
  {
    icon: 'trending_up',
    title: 'trendingNewsDiscovery',
    description: 'followEmergingStoriesAndFindTopics',
    rows: [
      ['localNews', 'transitPlannersProposeANewBus'],
      ['energy', 'cityOpensConsultationOnRooftopSolar'],
    ],
  },
  {
    icon: 'shield',
    title: 'trustedAndBannedSources',
    description: 'organizeTrustedSourcesAndKeepTrack',
    rows: [
      ['cityTransportDepartment', 'trusted'],
      ['exampleAnonymousFeed', 'banned'],
    ],
  },
  {
    icon: 'folder_managed',
    title: 'articleManagement',
    description: 'organizeDraftsAndPublishedArticlesAs',
    rows: [
      ['cityConsidersNewTransitRoute', 'draft'],
      ['aGuideToThePublicHearing', 'published'],
    ],
  },
  {
    icon: 'menu_book',
    title: 'citationManagement',
    mint: true,
    description: 'keepReferenceDetailsAndSourceAttributions',
    rows: [
      ['01RouteProposal', 'cityTransportDepartment'],
      ['02MeetingMinutes', 'transitAdvisoryCommittee'],
    ],
  },
  {
    icon: 'search',
    title: 'articleAndJournalistSearch',
    layout: 'md:col-span-2 lg:col-span-3',
    description: 'findArticlesByTopicAndLook',
    rows: [
      ['articleResult', 'cityConsidersNewTransitRoute'],
      ['journalistResult', 'samiraHaddadLocalReporting'],
    ],
  },
]
