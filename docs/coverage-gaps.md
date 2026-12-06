# Coverage gaps

From the final Vitest V8 coverage run. Branch entries identify the branch line and one-based alternative number. See the generated HTML report for highlighted source.

| Source | Uncovered lines | Uncovered function lines | Branch alternatives |
| --- | --- | --- | --- |
| [src/app/store.js](../src/app/store.js) | 9, 11, 14, 15, 16, 17, 22, 24 | 13, 24 | 16.1, 16.2, 16.1, 16.2 |
| [src/components/layout/PublicHeader.jsx](../src/components/layout/PublicHeader.jsx) | — | — | 42.1 |
| [src/components/layout/PublicLayout.jsx](../src/components/layout/PublicLayout.jsx) | 14, 15, 16, 17 | — | 13.1, 15.1, 15.2 |
| [src/components/layout/PublicLoginLink.jsx](../src/components/layout/PublicLoginLink.jsx) | — | — | 4.2 |
| [src/components/layout/Sidebar.jsx](../src/components/layout/Sidebar.jsx) | — | — | 49.1 |
| [src/components/layout/WorkspaceShell.jsx](../src/components/layout/WorkspaceShell.jsx) | 28, 60 | 17, 27, 60 | 21.1, 21.2, 22.1, 28.1, 28.2, 52.2 |
| [src/components/ui/Avatar.jsx](../src/components/ui/Avatar.jsx) | — | — | 27.1, 34.2, 34.3 |
| [src/components/ui/Dialog.jsx](../src/components/ui/Dialog.jsx) | — | — | 12.2, 28.2 |
| [src/components/ui/Pagination.jsx](../src/components/ui/Pagination.jsx) | 22, 36 | 22, 36 | — |
| [src/features/admin/controllers/useJournalistDirectory.js](../src/features/admin/controllers/useJournalistDirectory.js) | — | — | 37.2, 49.1, 50.2 |
| [src/features/admin/controllers/useJournalistForm.js](../src/features/admin/controllers/useJournalistForm.js) | 26, 27 | — | 25.1, 26.1, 26.2 |
| [src/features/admin/views/components/JournalistForm.jsx](../src/features/admin/views/components/JournalistForm.jsx) | — | — | 66.2 |
| [src/features/admin/views/pages/AdminDashboardPage.jsx](../src/features/admin/views/pages/AdminDashboardPage.jsx) | — | — | 45.1, 46.1, 48.1, 49.1 |
| [src/features/articles/controllers/useArticleWorkspace.js](../src/features/articles/controllers/useArticleWorkspace.js) | 29, 33, 34, 35 | 28, 32 | 33.1, 33.2, 33.1, 33.2 |
| [src/features/articles/editor/controllers/suggestionSelection.js](../src/features/articles/editor/controllers/suggestionSelection.js) | 29 | — | 8.1, 28.1 |
| [src/features/articles/editor/controllers/useArticleEditor.js](../src/features/articles/editor/controllers/useArticleEditor.js) | 64, 65, 66 | 62 | 64.1, 64.2 |
| [src/features/articles/editor/controllers/useArticleExport.js](../src/features/articles/editor/controllers/useArticleExport.js) | 8, 9, 10, 12 | 7 | — |
| [src/features/articles/editor/controllers/useAssistant.js](../src/features/articles/editor/controllers/useAssistant.js) | 52, 53, 78, 79, 108, 109, 110, 112 | 51, 107 | 23.2, 35.1, 53.1, 53.2, 62.1, 78.1, 78.2, 79.1, 79.2, 81.2, 95.1, 96.1, 96.2, 102.1, 118.1 |
| [src/features/articles/editor/controllers/useTranscript.js](../src/features/articles/editor/controllers/useTranscript.js) | 38, 39, 55 | — | 28.1, 38.1, 38.2, 39.1, 39.2, 49.1, 51.1, 54.2 |
| [src/features/articles/editor/controllers/useWriter.js](../src/features/articles/editor/controllers/useWriter.js) | 60, 61 | — | 42.1, 72.1, 82.1, 90.2 |
| [src/features/articles/editor/integrations/citationExtension.js](../src/features/articles/editor/integrations/citationExtension.js) | 27, 28 | 25, 27, 28 | 16.2 |
| [src/features/articles/editor/integrations/subjectivityExtension.js](../src/features/articles/editor/integrations/subjectivityExtension.js) | 9 | 9 | 9.1 |
| [src/features/articles/editor/models/referenceModel.js](../src/features/articles/editor/models/referenceModel.js) | — | 36 | 35.2 |
| [src/features/articles/editor/models/writerModel.js](../src/features/articles/editor/models/writerModel.js) | — | — | 27.1, 41.1, 43.1, 55.7 |
| [src/features/articles/editor/services/articleExport.js](../src/features/articles/editor/services/articleExport.js) | 18, 19, 20, 36, 39, 74, 80, 84, 87 | 39, 60, 73, 83 | 17.2, 18.1, 18.2, 19.1, 19.2, 25.2, 27.1, 27.1, 27.2, 29.2, 30.3, 51.2, 55.2, 56.2, 60.1, 60.2, 64.2, 80.1, 80.2, 85.1, 85.2 |
| [src/features/articles/editor/services/mockWriterService.js](../src/features/articles/editor/services/mockWriterService.js) | 34, 38, 41, 42 | — | 33.2, 37.1, 41.1, 41.2, 47.2 |
| [src/features/articles/editor/views/components/AIAssistantPanel.jsx](../src/features/articles/editor/views/components/AIAssistantPanel.jsx) | 46, 74 | 46, 74 | 64.2, 65.2 |
| [src/features/articles/editor/views/components/ArticleEditor.jsx](../src/features/articles/editor/views/components/ArticleEditor.jsx) | 41 | 41 | 11.2 |
| [src/features/articles/editor/views/components/ArticleExportDialog.jsx](../src/features/articles/editor/views/components/ArticleExportDialog.jsx) | 22, 23 | 22, 23 | 16.2 |
| [src/features/articles/editor/views/components/ChatMessage.jsx](../src/features/articles/editor/views/components/ChatMessage.jsx) | — | — | 16.1, 18.1 |
| [src/features/articles/editor/views/components/CitationPanel.jsx](../src/features/articles/editor/views/components/CitationPanel.jsx) | — | — | 32.3, 45.2 |
| [src/features/articles/editor/views/components/EditorHeader.jsx](../src/features/articles/editor/views/components/EditorHeader.jsx) | 77 | 77 | — |
| [src/features/articles/editor/views/components/EditorSourcesPanel.jsx](../src/features/articles/editor/views/components/EditorSourcesPanel.jsx) | 39, 50, 56, 82 | 39, 50, 56, 82 | 17.3, 89.2, 91.1, 91.2 |
| [src/features/articles/editor/views/components/FormattingToolbar.jsx](../src/features/articles/editor/views/components/FormattingToolbar.jsx) | 44 | 44 | — |
| [src/features/articles/editor/views/components/ReferenceForm.jsx](../src/features/articles/editor/views/components/ReferenceForm.jsx) | 28, 29, 30, 31 | 27, 28 | 29.1, 29.2, 59.2, 67.2 |
| [src/features/articles/editor/views/components/SubjectivityLegend.jsx](../src/features/articles/editor/views/components/SubjectivityLegend.jsx) | — | — | 15.2, 18.2, 23.1, 26.2 |
| [src/features/articles/editor/views/components/TranscriptPanel.jsx](../src/features/articles/editor/views/components/TranscriptPanel.jsx) | 59 | 59 | 43.2 |
| [src/features/articles/editor/views/pages/ArticleWriterPage.jsx](../src/features/articles/editor/views/pages/ArticleWriterPage.jsx) | 80, 95, 130 | 80, 95, 130 | 173.2 |
| [src/features/articles/models/articleWorkspace.js](../src/features/articles/models/articleWorkspace.js) | 12 | — | 8.2, 56.2 |
| [src/features/articles/views/components/ArticleContentRenderer.jsx](../src/features/articles/views/components/ArticleContentRenderer.jsx) | — | — | 33.2, 34.2 |
| [src/features/articles/views/components/ArticleDetailsHeader.jsx](../src/features/articles/views/components/ArticleDetailsHeader.jsx) | — | — | 28.2, 29.2 |
| [src/features/articles/views/components/ArticleFilterToolbar.jsx](../src/features/articles/views/components/ArticleFilterToolbar.jsx) | 39, 57, 69 | 39, 57, 69 | — |
| [src/features/articles/views/components/ArticlePreview.jsx](../src/features/articles/views/components/ArticlePreview.jsx) | — | — | 18.2 |
| [src/features/articles/views/components/ArticleReferences.jsx](../src/features/articles/views/components/ArticleReferences.jsx) | — | — | 31.2 |
| [src/features/articles/views/components/ArticleRowActions.jsx](../src/features/articles/views/components/ArticleRowActions.jsx) | 42 | 42 | 34.2 |
| [src/features/articles/views/components/ArticlesTable.jsx](../src/features/articles/views/components/ArticlesTable.jsx) | 25 | — | 24.1 |
| [src/features/articles/views/components/PublishedArticleCard.jsx](../src/features/articles/views/components/PublishedArticleCard.jsx) | 33 | 33 | 49.2, 52.2 |
| [src/features/articles/views/pages/ArticleDetailsPage.jsx](../src/features/articles/views/pages/ArticleDetailsPage.jsx) | 18 | 18 | 14.1, 17.2 |
| [src/features/articles/views/pages/MyArticlesPage.jsx](../src/features/articles/views/pages/MyArticlesPage.jsx) | 59, 61, 79, 93, 94, 96 | 59, 61, 79, 93, 94, 96 | 81.2, 95.2 |
| [src/features/auth/controllers/useFormSubmission.js](../src/features/auth/controllers/useFormSubmission.js) | — | — | 21.1, 25.2 |
| [src/features/dashboard/views/components/DashboardArticles.jsx](../src/features/dashboard/views/components/DashboardArticles.jsx) | — | — | 25.2 |
| [src/features/dashboard/views/components/DashboardTrendingNews.jsx](../src/features/dashboard/views/components/DashboardTrendingNews.jsx) | 30 | 30 | — |
| [src/features/dashboard/views/components/QuickActionCard.jsx](../src/features/dashboard/views/components/QuickActionCard.jsx) | — | — | 14.2 |
| [src/features/dashboard/views/components/WelcomeBanner.jsx](../src/features/dashboard/views/components/WelcomeBanner.jsx) | — | — | 23.2 |
| [src/features/explore/controllers/useExploreDirectory.js](../src/features/explore/controllers/useExploreDirectory.js) | 31 | — | 30.2 |
| [src/features/explore/views/components/ExploreArticleResults.jsx](../src/features/explore/views/components/ExploreArticleResults.jsx) | — | — | 9.2 |
| [src/features/explore/views/components/ExploreFilterToolbar.jsx](../src/features/explore/views/components/ExploreFilterToolbar.jsx) | 13, 29, 53, 65, 73, 79 | 13, 28, 53, 65, 73, 79 | — |
| [src/features/journalists/models/publishedArticleFilters.js](../src/features/journalists/models/publishedArticleFilters.js) | 6 | — | 4.2 |
| [src/features/journalists/views/components/JournalistProfileHeader.jsx](../src/features/journalists/views/components/JournalistProfileHeader.jsx) | — | — | 18.1 |
| [src/features/journalists/views/components/PublishedArticles.jsx](../src/features/journalists/views/components/PublishedArticles.jsx) | 21, 37, 63, 71, 83, 90 | 21, 36, 63, 71, 83, 90 | 112.1, 114.2 |
| [src/features/news/controllers/useNewsDialogs.js](../src/features/news/controllers/useNewsDialogs.js) | — | — | 20.1 |
| [src/features/news/controllers/useTrendingNews.js](../src/features/news/controllers/useTrendingNews.js) | 19, 23 | 18, 19, 22 | 27.1 |
| [src/features/news/services/mockNewsService.js](../src/features/news/services/mockNewsService.js) | 15, 22 | 14 | 21.1 |
| [src/features/news/views/components/FactCheckModal.jsx](../src/features/news/views/components/FactCheckModal.jsx) | — | — | 101.2 |
| [src/features/news/views/components/NewsCardParts.jsx](../src/features/news/views/components/NewsCardParts.jsx) | 40, 91 | 40, 91 | 30.1 |
| [src/features/news/views/components/NewsToolbar.jsx](../src/features/news/views/components/NewsToolbar.jsx) | 22, 49, 61, 70, 83, 97 | 22, 49, 61, 70, 83, 97 | — |
| [src/features/news/views/pages/TrendingNewsPage.jsx](../src/features/news/views/pages/TrendingNewsPage.jsx) | 39 | 39 | — |
| [src/features/profile/controllers/usePasswordChange.js](../src/features/profile/controllers/usePasswordChange.js) | 35 | — | 34.1 |
| [src/features/profile/controllers/usePersonalDetails.js](../src/features/profile/controllers/usePersonalDetails.js) | 27, 28, 29, 30, 31, 32, 36, 37, 38, 39, 43, 44, 45, 48, 49, 50, 51, 53, 55 | 26, 29, 35, 42, 48 | 20.1, 27.1, 27.2, 36.1, 36.2, 43.1, 43.2, 49.1, 49.2 |
| [src/features/profile/controllers/useProfileController.js](../src/features/profile/controllers/useProfileController.js) | 14, 15 | 14, 15 | — |
| [src/features/profile/controllers/useProfileDraft.js](../src/features/profile/controllers/useProfileDraft.js) | 26, 32, 33, 34, 38, 39 | 26, 31, 37 | 42.2 |
| [src/features/profile/controllers/useProfilePhoto.js](../src/features/profile/controllers/useProfilePhoto.js) | 18, 19, 20, 24, 25, 26, 28, 29, 30, 31, 32, 35, 36, 37, 38, 40, 41, 42, 43, 45, 46, 47, 49, 52, 54, 55, 56, 60, 61, 62 | 17, 23, 59 | 11.1, 18.1, 18.2, 26.1, 26.2, 30.1, 30.2, 45.1, 45.2, 52.1, 52.2 |
| [src/features/profile/views/components/AccountSecurity.jsx](../src/features/profile/views/components/AccountSecurity.jsx) | 43 | 43 | — |
| [src/features/profile/views/components/ProfileInformation.jsx](../src/features/profile/views/components/ProfileInformation.jsx) | — | — | 73.2, 83.1 |
| [src/features/profile/views/components/ProfilePhoto.jsx](../src/features/profile/views/components/ProfilePhoto.jsx) | 25 | 25 | 24.1, 37.2 |
| [src/features/sources/controllers/useSourceDirectory.js](../src/features/sources/controllers/useSourceDirectory.js) | 31 | 30 | 28.1, 44.1, 60.2, 64.1 |
| [src/features/sources/controllers/useSourceForm.js](../src/features/sources/controllers/useSourceForm.js) | — | — | 18.2 |
| [src/features/sources/services/sourceExport.js](../src/features/sources/services/sourceExport.js) | 35, 36 | 34 | — |
| [src/features/sources/views/components/SourceFormDrawer.jsx](../src/features/sources/views/components/SourceFormDrawer.jsx) | 29 | 29 | 35.1, 59.2, 88.1, 97.2 |
| [src/features/sources/views/components/SourceTabs.jsx](../src/features/sources/views/components/SourceTabs.jsx) | 43 | 43 | 15.2 |
| [src/features/sources/views/components/SourceToolbar.jsx](../src/features/sources/views/components/SourceToolbar.jsx) | 34, 45, 63 | 34, 45, 63 | 44.2 |
| [src/features/sources/views/pages/SourceManagementPage.jsx](../src/features/sources/views/pages/SourceManagementPage.jsx) | — | — | 81.2, 97.2, 110.1, 110.2, 113.1, 113.2, 116.1, 116.2, 120.1, 120.2, 121.1, 121.2, 123.1, 123.2, 124.1, 124.2 |
| [src/main.jsx](../src/main.jsx) | 10 | — | — |
| [src/routes/writerPaths.js](../src/routes/writerPaths.js) | — | — | 2.2 |
