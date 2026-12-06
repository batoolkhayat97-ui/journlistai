# Journalist AI software architecture

## System architecture

Journalist AI is a client-rendered React application for a session-local editorial workspace. Vite builds the assets and lazy route modules. React Router selects the public, visitor, workspace, or full-width writer layout. Redux Toolkit manages committed records, React Hook Form manages form drafts, and Tiptap manages the editable document. English and Arabic catalogs drive interface text and document direction.

The application entry point initializes localization, creates the React root, and supplies the router and Redux store. The browser provides file downloads, clipboard access, photo selection, and language preference storage. Mock services return local data or delayed simulated results. Article, journalist, source, and profile mutations remain in memory.

[Application entry point](../src/main.jsx) · [Route configuration](../src/routes/router.jsx) · [Store composition](../src/app/store.js) · [Localization](../src/i18n/config.js)

```mermaid
flowchart TB
    User["Reader or workspace user"] --> App["React application"]
    App --> Router["React Router and layout groups"]
    Router --> Pages["Lazy feature pages"]
    Pages --> Controllers["Feature controllers"]
    Controllers --> Store["Redux Toolkit store"]
    Controllers --> Services["Local mock services and export serializers"]
    Pages --> Locale["i18next catalogs"]
    Locale --> Document["Document language and direction"]
    Services --> Browser["Browser file downloads"]
    Pages --> Editor["Tiptap editor"]
    Controllers --> Editor
```

## Feature-based MVC in React

Routed feature components live in `views/pages/`. Feature-specific dialogs, panels, forms, cards, and their presentation metadata live in `views/components/`. Shared layout shells and UI primitives stay in `src/components/`.

| Layer       | Responsibility                                                                                              | Example                                                                                                                                                                                  |
| ----------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Model       | Record shape, invariants, validation, reducers, selectors, and pure derivations                             | [Article selectors](../src/features/articles/models/articleSelectors.js), [source schemas](../src/features/sources/models/sourceSchema.js)                                               |
| View        | Compose markup, translate visible labels, pass interactions to controllers, and manage presentation details | [Dashboard page](../src/features/dashboard/views/pages/DashboardPage.jsx), [source table](../src/features/sources/views/components/SourceTable.jsx)                                      |
| Controller  | Coordinate route parameters, store reads and actions, drafts, dialogs, and service calls                    | [Dashboard controller](../src/features/dashboard/controllers/useDashboard.js), [source directory controller](../src/features/sources/controllers/useSourceDirectory.js)                  |
| Service     | Simulate external requests or serialize data for a browser operation                                        | [Mock news service](../src/features/news/services/mockNewsService.js), [article export](../src/features/articles/editor/services/articleExport.js)                                       |
| Integration | Adapt a library lifecycle or document representation to a feature                                           | [Citation extension](../src/features/articles/editor/integrations/citationExtension.js), [subjectivity extension](../src/features/articles/editor/integrations/subjectivityExtension.js) |

The usual dependency direction is view to controller to model or service. Views also render model data and call simple pure presentation helpers. The application owns store and route composition. Cross-feature dependencies are justified where one workflow needs another feature's records. For example, Admin's deletion controller combines the journalist directory with article ownership to protect existing articles. The base article and journalist models share a workspace fixture for the selected journalist.

This structure adapts MVC to React with route entry components and focused controller hooks. Separation is partial in some features. The writer view still composes several dialogs and editor callbacks, and the subjectivity legend coordinates mounting decorations through a view effect. Some presentation paths read pure model helpers directly. These couplings are visible in the source and remain bounded by the editorial workflow.

```mermaid
flowchart LR
    WriterPage["ArticleWriterPage"] --> Writer["useWriter and useWriterRoute"]
    WriterPage --> EditorView["ArticleEditor and writer panels"]
    Writer --> EditorController["useArticleEditor"]
    EditorController --> Citation["Citation integration"]
    EditorController --> Highlight["Subjectivity integration"]
    Highlight --> Rules["Pure demo classification"]
    Writer --> ArticleSlice["Articles slice"]
    Writer --> Policy["Source selectors"]
    WriterPage --> ExportDialog["ArticleExportDialog"]
    ExportDialog --> ExportController["useArticleExport"]
    ExportController --> Export["Article export service"]
    Export --> Download["downloadBlob utility"]
```

The export dialog is opened by the writer page as a sibling of the editor panel. It receives the draft and delegates download handling to the export controller.

## Redux and application data flow

Store composition uses `combineSlices` for Articles, Journalists, Sources, and Profile. Reducers update committed session data. Memoized selectors derive filtered records and counts, while page filters, dialog state, editor drafts, and transient requests stay local. Other routes observe publication through selectors. Auth and password forms do not dispatch credentials.

The profile listener revokes the previous saved photo object URL when a replacement is committed. An unsaved photo is owned and cleaned up by the profile workflow. Language preference is stored separately from Redux.

```mermaid
sequenceDiagram
    actor Journalist
    participant View as Writer view
    participant Controller as useWriter
    participant Model as Draft validation
    participant Store as Redux Articles slice
    participant Discover as Explore and Journalist Profile
    Journalist->>View: Confirm simulated publication
    View->>Controller: Save and publish the current draft
    Controller->>Model: Check title, category and body
    alt Draft is invalid
        Model-->>Controller: Validation message key
        Controller-->>View: Display localized error
    else Draft is valid
        Model-->>Controller: Validation succeeds
        Controller->>Store: articleSaved
        Controller->>Store: mockArticlePublished
        Store-->>Discover: Published selectors expose the record
        Controller-->>View: Update the saved baseline and status
    end
```

## SOLID in the implementation

| Principle             | Source evidence                                                                                                                                                                                                                                                            | Qualification                                                                                                                                                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Single Responsibility | [Article export](../src/features/articles/editor/services/articleExport.js) and [Sources export](../src/features/sources/services/sourceExport.js) serialize their domain data. [downloadBlob](../src/utils/downloadBlob.js) owns temporary anchor and object URL cleanup. | Serialization and download initiation are still exposed by each service as a cohesive workflow.                                                                                                                                                     |
| Open/Closed           | The writer composes separate [citation](../src/features/articles/editor/integrations/citationExtension.js) and [subjectivity](../src/features/articles/editor/integrations/subjectivityExtension.js) extensions with Tiptap's StarterKit.                                  | Extension components are additive at Tiptap's extension boundary. Supporting a new document node in published rendering or export still requires updating their explicit renderers.                                                                 |
| Liskov Substitution   | [useFormSubmission](../src/features/auth/controllers/useFormSubmission.js) accepts an async request callback selected by the login or registration page. Both follow the same email-input and promise settlement contract.                                                 | The codebase uses composition and plain functions. Class substitutability is largely inapplicable, and callback contracts are enforced by usage and tests rather than static interfaces.                                                            |
| Interface Segregation | [NewsDialogs](../src/features/news/views/components/NewsDialogs.jsx) passes selected article, result, filtered evidence, and callbacks to [FactCheckModal](../src/features/news/views/components/FactCheckModal.jsx). The modal has no store access.                       | Larger controllers still return multiple related fields for page composition.                                                                                                                                                                       |
| Dependency Inversion  | Writer, News, Dashboard, and the account demo pages supply service callbacks to their controllers. [Source CSV serialization](../src/features/sources/services/sourceExport.js) takes a translation callback.                                                              | The account demo accepts an email-only callback. Feed initialization is synchronous. Future backend transports must supply these contracts or revise them where the workflows change. Export controllers still call concrete client-side exporters. |

## Service composition

`ArticleWriterPage` selects the writer's default draft-generation and suggestion functions. Trending News and Dashboard select an initial-feed reader and a fact-check function. Only Trending News needs the manual refresh function. Login and Register select independent email-only submission callbacks and pass them through their forms. Test callers can supply replacements to the same entry points. These props are local composition decisions, and the router continues to lazy-load the pages as before.

Controllers own pending state, validation, error presentation, and stale-response rules. Services resolve with data that conforms to the capability contract or reject on failure. The mock adapter translates transcript-generation input into the writer mock's existing transcript mode. Local exports remain concrete because their serialization and browser download behavior is part of the feature.

See [SOLID compliance and service contracts](solid-compliance.md) for the precise signatures, substitution evidence, and remaining limitations.

## Patterns used and why

- **Composition.** The router nests pages under layout components. The writer composes transcript, article, and assistant panels in [EditorWorkspaceLayout](../src/components/layout/EditorWorkspaceLayout.jsx). This shares shell behavior without an inheritance hierarchy.
- **Unidirectional state flow.** Controller callbacks dispatch Redux actions. Reducers produce committed state, and subscribed selectors drive rendering. Separating drafts from committed records keeps editing changes local until save.
- **Adapter.** The editor integrations translate between Tiptap or ProseMirror operations and app concepts such as citations and classification spans. The Redux article model stores structured document data.
- **Callback-based substitution.** Writer, news, and account demo controllers reuse their workflows with independently supplied service functions. This is a local composition technique, with no factory or dependency-injection framework.

## Validation and errors

React Hook Form connects fields to Zod schemas with the resolver. Shared [identity](../src/utils/identityValidation.js) and [professional](../src/utils/professionalValidation.js) rules provide consistent field constraints. Features compose their own required and optional fields. For example, Admin permits an omitted organization and collects no credentials. Profile owns photo and website validation. Article publishing validates title, category, and body, while reference entry checks HTTP(S) URLs and active source policy.

Inputs with field errors connect invalid controls to localized messages. Form controllers retain unsaved input after validation fails. The [route error boundary](../src/routes/RouteErrorPage.jsx) provides a localized recovery screen. Missing articles and journalists have dedicated view states. News tracks the active fact-check selection and drops stale results. Writer requests use abort signals and selection checks before applying changes. Export link and object URL cleanup runs even if download activation throws. Client validation is useful for feedback and local data consistency. Any future API must enforce its own validation.

## Test strategy and functional requirements traceability

Vitest runs pure model and service checks, rendered jsdom interactions, and memory-router integration tests. The table uses requirement IDs from the project brief. Rows for simulated workflows describe the frontend behavior the tests can establish.

| Requirement                                                  | Implementation                                                                                                                                                                                                  | Representative verification                                                                                                                                                                                       |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR1 Mock login                                               | [Login controller](../src/features/auth/controllers/useLoginForm.js)                                                                                                                                            | [Login form](../src/features/auth/tests/LoginForm.test.jsx) and [navigation](../src/features/auth/tests/loginNavigation.test.jsx)                                                                                 |
| FR2 Mock sign-up                                             | [Registration schema](../src/features/auth/models/registrationSchema.js) and [mock registration service](../src/features/auth/services/mockRegistrationService.js)                                              | [Schema](../src/features/auth/tests/registrationSchema.test.js) and [service](../src/features/auth/tests/mockRegistrationService.test.js)                                                                         |
| FR3 Trending News and FR4 filtering                          | [Trending News controller](../src/features/news/controllers/useTrendingNews.js), [news filters](../src/features/news/models/filterNews.js)                                                                      | [Filter cases](../src/features/news/tests/filterNews.test.js), [refresh interaction](../src/features/news/tests/TrendingNewsPage.test.jsx)                                                                        |
| FR5 AI-assisted authoring, FR6 editing, and FR7 saving       | [Writer controller](../src/features/articles/editor/controllers/useWriter.js) and [mock suggestion service](../src/features/articles/editor/services/mockWriterService.js)                                      | [Writer interactions](../src/features/articles/editor/tests/ArticleWriterPage.test.jsx) and [suggestion service cases](../src/features/articles/editor/tests/mockWriterService.test.js)                           |
| FR8 Trusted and banned sources                               | [Source directory controller](../src/features/sources/controllers/useSourceDirectory.js)                                                                                                                        | [Policy and validation](../src/features/sources/tests/sources.test.js), [rendered source management](../src/features/sources/tests/SourceFormDrawer.test.jsx)                                                     |
| FR9 Article export                                           | [Article export service](../src/features/articles/editor/services/articleExport.js)                                                                                                                             | [Writer export and Markdown cases](../src/features/articles/editor/tests/ArticleWriterPage.test.jsx), [browser download adapter cleanup](../src/utils/downloadBlob.test.js)                                       |
| FR10 Mock fact-checking                                      | [News dialogs controller](../src/features/news/controllers/useNewsDialogs.js)                                                                                                                                   | [Rendered fact-check flow](../src/features/news/tests/factCheck.test.jsx)                                                                                                                                         |
| FR11 Simulated publication                                   | [Articles slice](../src/features/articles/models/articlesSlice.js), [writer controller](../src/features/articles/editor/controllers/useWriter.js)                                                               | [Publish and update states](../src/features/articles/editor/tests/ArticleWriterPage.test.jsx), [visitor discovery integration](../src/routes/visitorRoutes.test.jsx)                                              |
| FR18 Article search and FR19 journalist search               | [Explore filters](../src/features/explore/models/exploreFilters.js), [directory controller](../src/features/explore/controllers/useExploreDirectory.js)                                                         | [Model filtering](../src/features/explore/tests/exploreFilters.test.js), [Explore integration](../src/features/explore/tests/ExplorePlatformPage.test.jsx), [Arabic search](../src/routes/visitorRoutes.test.jsx) |
| Citation and reference management                            | [Reference model](../src/features/articles/editor/models/referenceModel.js), [citation extension](../src/features/articles/editor/integrations/citationExtension.js)                                            | [Writer citation interactions](../src/features/articles/editor/tests/ArticleWriterPage.test.jsx), [published citation rendering](../src/features/articles/tests/ArticleDetailsPage.test.jsx)                      |
| Directory administration, profile settings, and localization | [Admin controller](../src/features/admin/controllers/useJournalistDirectory.js), [profile controller](../src/features/profile/controllers/useProfileController.js), [i18n configuration](../src/i18n/config.js) | [Directory workflows](../src/features/admin/tests/adminDashboard.test.jsx), [profile integration](../src/routes/visitorRoutes.test.jsx), [language switching](../src/i18n/config.test.jsx)                        |

Run `npm run lint`, `npm run format:check`, `npm test`, `npm run test:coverage`, and `npm run build`. Coverage includes unimported JavaScript and JSX source files and is diagnostic. jsdom verifies DOM state and handlers with browser APIs stubbed where needed. Real keyboard focus, native dialogs, clipboard permissions, downloads, viewport layout, and browser history behavior need browser verification. Playwright remains deferred.

[Engineering audit](engineering-audit.md) · [Interaction verification](interaction-verification.md) · [Line and branch gaps](coverage-gaps.md)

## Mock limitations and backend integration boundaries

- Authentication forms and password changes simulate user-facing workflows. The current app has no authenticated session, durable account, role checks, or access policy. A backend integration would need server-side identity, validation, authorization, and session management before these workflows could represent real accounts.
- The news service exposes a seeded feed and a demonstration fact-check result. It performs no ingestion, claim verification, or evidence retrieval. Source policies govern local editorial behavior and furnish no independent evidence.
- Writer suggestions and subjectivity highlighting are demonstrations. The service and controller boundaries provide locations for a future AI request and response contract, including cancellation, provenance, errors, and stale-result handling.
- Article publication, source mutations, journalist edits, and profile changes persist only within the current store session. Real persistence would require API client and error-mapping boundaries, stable backend IDs, concurrency and conflict handling, and server-side ownership rules. The existing mock workspace identity is a fixture for frontend behavior.
- Article and Sources downloads are browser-generated. External publication, durable storage, and inter-user synchronization require separate design and verification.
