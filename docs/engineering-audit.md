# Frontend engineering audit

## Findings and disposition

| Severity | Finding | Disposition |
| --- | --- | --- |
| High | The original application lacked functional Arabic switching. | Added EN and AR catalogs, language controls, persistent preference, document direction, locale formatting, and Arabic typography. Catalog parity and selected routes are checked in jsdom. |
| Medium | Workflow, rendering, validation, and service calls were interleaved across feature modules. | Organized feature layers and extracted stateful workflows in admin, articles, writer, authentication forms, news, profile, and sources. |
| Medium | Unknown public and visitor routes entered the React Router error screen. | Added context-specific recovery routes and regression tests. |
| Medium | Trending News passed an undefined result to the feed during integration. | The news controller derives results from the active filters and passes them to the view. |
| Medium | The entry bundle exceeded 500 kB. | Lazy-loaded Profile Settings and put React and its renderer in a separately cacheable chunk. The entry moved from 515.36 kB to 220.26 kB minified. The lazy writer is 437.53 kB. Entry size excludes dynamically loaded and shared chunks. The local outlined icon font weighs 495.02 kB. Actual transfer size and rendering performance remain to be measured. |
| Low | The Profile Settings page sat outside its feature and an unreferenced placeholder remained. | Moved the page and removed the placeholder. |

## Feature architecture

| Feature | Responsibilities after refactor | Remaining boundary work |
| --- | --- | --- |
| Admin | Directory and form controllers drive views. Models own search and validation. | Admin composes shared identity and professional validation and accepts directory fields only. Deletion combines public model selectors in the Admin controller. |
| Articles | Models own article state and content. Controllers drive details and workspace actions. | Writer paths now live under routes. Published article cards live with articles and are shared by Explore and journalist profiles. |
| Article Writer | Writer, assistant, transcript, and export hooks coordinate state and services. Model modules own document and reference rules. | Review editor extension coupling and cover cancellation and alternate export paths. |
| Auth frontend | Form controllers coordinate validation, mock submission, and navigation. Mock services are feature-local. | Exercise additional rejection and cancellation paths. |
| Dashboard | Dashboard views consume article and news data through existing selectors and workflow modules. | The controller owns subscriptions, filters, preview state, news loading, and dialog actions. Views use the Articles and News widget interfaces. |
| Explore | Domain filters sit in models. A directory controller owns mode and filter coordination. The page composes results and controls. | Article results take author data from the controller directory and avoid per-card Redux subscriptions. Additional filter combinations remain open. |
| Journalists | Journalist records, selectors, and article filters live with the feature models. | Review profile page orchestration and search interactions. |
| Landing | Sections share a presentation catalog and compose a static view. | Run visual checks for the Arabic layout. |
| News | Trending News and dialog controllers coordinate the mock service and feed filters. | Fact-check evidence filtering lives in a model and uses the shared Sources policy rule. Refresh success, failure and feedback dismissal are covered. |
| Profile | Controllers coordinate profile drafts, personal information, photo selection, and mock password changes. | Exercise controller edge cases through rendered forms. |
| Sources | Directory and form controllers drive source views. Models own policy and domain rules. Export is a service. | Rendered add, policy edit, keyboard tab selection and delete are verified. Native export and remaining validation combinations are open. |
| Visitor, shared UI, routes and app | Shared shells handle navigation and layout. Router owns route composition and Redux remains under app. Shared controls provide language and direction support. | Verify browser focus, viewport layouts, and the native dialog lifecycle later. |

See the [source tree](source-tree.md) and [interaction verification matrix](interaction-verification.md). Static relative import review found no cycles in production JavaScript or JSX.

## Focused Dashboard and directory cleanup

- Dashboard renders controller-provided state and actions. Articles and News each expose the reusable widgets that other features render. Dashboard still reuses their domain queries and demo news workflow at the controller boundary.
- Admin and Profile compose shared name, email, biography, title, and organization rules. Admin allows an omitted or blank organization. Profile retains its own username, photo, website, and mock password validation.
- The mock workspace identifies the seeded journalist. Article models no longer import the Journalist feature to obtain that identity. Admin owns the workflow that combines article ownership and journalist records for deletion. The table and mutation use the same guard, and the mutation rereads current state before removing a record.
- The Admin directory collects and validates only record fields. Tests exercise duplicate email rejection through the form, successful credential-free creation, editing, cancellation, eligible deletion, and protection for the selected journalist and authors with drafts.
- A static review of 193 production JavaScript and JSX modules found no relative-import cycles. Articles and Journalists still read each other's public domain data in their presentation and controller layers. Article citation and news evidence models still depend on the Sources policy rule. Those dependencies reflect existing product relationships.

## Targeted closure of the read-only audit

| Finding | Resolution and verification |
| --- | --- |
| Arabic category searches missed matches | Sources and Explore pass display-label translation to their filters and retain stable category IDs. Rendered tests search using the Arabic labels. |
| Markdown interpreted literal prose as block syntax | Export escapes structural punctuation and literal paragraph indentation. Regression checks cover headings, numbered lines, bullets, thematic breaks, setext headings, and indentation alongside intentional headings, lists, and bold text. |
| Known-route errors lacked localized recovery | The three layout route groups share a localized error boundary. The memory router verifies recovery from a rejected lazy import and a thrown render error. |
| Layouts lacked a keyboard bypass | Public and workspace layouts render a localized skip link before navigation and focus the main target on activation in jsdom. Native keyboard order and viewport behavior remain browser checks. |
| Sources CSV used English headings in Arabic | The active Sources catalog supplies the headings and category and policy values. Tests retain quoted fields and spreadsheet formula protection. |
| Route and store lookups appeared directly in views | Writer and Journalist Profile delegate route and record lookup to controllers. The News controller filters supplied evidence against the Sources policy before rendering it. The dialog is named NewsDetailsDialog. |
| Subjectivity model mixed classification with editor rendering | The model matches demo sentences. The Tiptap integration maps classifications to document positions and decorations. CSS owns presentation colors. |
| Broad subscriptions and repeated draft work | Article Details subscribes to the selected published record. Admin reads the published count directly. Writer word counting follows body changes, and dirty checks skip serialization for unchanged fields and short-circuit on scalar differences. |

Fact-check tests now render actual controls in jsdom. They exercise loading, simulation completion, rejection and retry, dismissal, pending request reuse, stale responses, and evidence URL and policy handling. Dialog APIs are stubbed for jsdom.

The final static import check parsed 227 JavaScript and JSX files and found no unresolved relative imports, extension mismatches, or cycles across 198 production modules. Existing intentional cross-feature dependencies remain, including the Sources policy used by citation and fact-check models and the public domain selectors used by Dashboard and Journalist Profile. The writer still couples its editor lifecycle to Tiptap through its controller and integration modules. No browser performance measurements were made.

### Files changed in this pass

| Area | Files |
| --- | --- |
| App shell and navigation | `src/routes/router.jsx`, `RouteErrorPage.jsx`, `visitorRoutes.test.jsx`; `src/components/layout/PublicLayout.jsx`, `WorkspaceShell.jsx`, `SkipToContent.jsx` |
| Sources and Explore | `src/features/sources/controllers/useSourceDirectory.js`, `models/sourceSelectors.js`, `services/sourceExport.js`, `tests/sources.test.js`, `tests/SourceFormDrawer.test.jsx`; `src/features/explore/controllers/useExploreDirectory.js`, `models/exploreFilters.js` |
| Articles and writer | `src/features/articles/controllers/useArticleDetails.js`, `models/articleSelectors.js`, `editor/controllers/useWriter.js`, `editor/controllers/useArticleEditor.js`, `editor/models/writerModel.js`, `editor/models/subjectivity.js`, `editor/integrations/subjectivityExtension.js`, `editor/services/articleExport.js`, `editor/views/pages/ArticleWriterPage.jsx`, `editor/views/components/SubjectivityLegend.jsx`, `editor/tests/ArticleWriterPage.test.jsx` |
| News | `src/features/news/controllers/useFactCheckEvidence.js`, `views/components/FactCheckModal.jsx`, `views/components/NewsDialogs.jsx`, `views/components/NewsDetailsDialog.jsx` (renamed from `views/ArticleDetails.jsx`), `tests/factCheck.test.jsx` |
| Admin and journalist profile | `src/features/admin/controllers/useJournalistDirectory.js`, `views/pages/AdminDashboardPage.jsx`; `src/features/journalists/controllers/useJournalistProfile.js`, `views/pages/JournalistProfilePage.jsx` |
| Shared styling and localization | `src/styles/index.css`; `src/i18n/locales/en/common.json`, `en/sources.json`, `ar/common.json`, `ar/sources.json` |
| Documentation | `docs/engineering-audit.md`, `interaction-verification.md`, `coverage-gaps.md`, `source-tree.md` |

## Academic quality pass

- Moved the Tiptap citation node and its ProseMirror marker pruning from the writer model to [the citation integration](../src/features/articles/editor/integrations/citationExtension.js). Citation representation, reference lookup, and undo-history behavior were preserved.
- Both export services delegate link creation, activation, removal, and object URL cleanup to [downloadBlob](../src/utils/downloadBlob.js). Their CSV and Markdown or plain-text serializers remain feature-owned. The utility tests assert both successful activation and cleanup when activation throws.
- ESLint 10's native JSX reference tracking recognizes component uses without ignoring uppercase bindings. Removing the exclusion identified one unused Icon import in the journalist management table. No lint dependency was added.
- Prettier now checks source files, the active build and lint configuration, package and formatter configuration, and the academic architecture documentation. Formatting across this scope was applied mechanically. The Playwright fixture and configuration remain outside the formatting pass.
- The [software architecture document](software-architecture.md) records system assembly, runtime layers, data flow, actual design patterns, partial SOLID compliance, validation, and functional requirements traceability.
- The import check parsed 229 JavaScript and JSX files. Across 199 production modules it found no cycles, unresolved relative imports, or JS/JSX extension mismatches. All local links in the architecture document resolve.

The writer page still composes several panels and dialogs, and its controllers coordinate multiple editor state transitions. These responsibilities remain cohesive to authoring. No complexity score was asserted. The library adapter, request lifecycle, and browser infrastructure expose the main side-effect boundaries. The final SOLID pass moved the named mock-backed dependencies to page composition. Direct client-export calls and some presentation-to-model calls remain intentional couplings.

## Targeted SOLID pass

The default writer, news, and account demo implementations are selected at page entry points. Their controller inputs are discrete callbacks or small objects of related capabilities. Dashboard needs fewer feed capabilities than Trending News. The transcript path owns cancellation and explicit acceptance independently from assistant chat. The form submission controller still sends only the validated email, and the registration controller now owns password-confirmation revalidation.

The rendered substitution tests send alternate functions through the production writer, news, Dashboard, login, and registration composition paths. The existing mock regressions remain in place. The tests exercise the input contract, output display, acceptance or rejection, stale responses, and credential clearing. They do not validate a backend transport.

See [SOLID compliance and service contracts](solid-compliance.md) for the status, examples, and remaining limitations of each principle.

## Directory organization

Across the substantial features, 13 route page modules moved to `views/pages/`, and 78 feature UI components plus three presentation metadata modules moved to `views/components/`. This includes the Article Writer subfeature. Router paths, component exports, behavior, and the MVC dependency direction were preserved. Shared layouts and UI primitives remain in their existing shared directories.

The import review found every JavaScript and JSX module reachable from the application entry point or a test. No production modules were removed. The empty `src/pages` directory and the unused placeholder folders `src/assets`, `src/hooks`, `src/mocks`, and `src/services` were removed. The four placeholder files were zero-byte `.gitkeep` entries.

The updated [source tree](source-tree.md) shows the new locations. The architecture and SOLID documents link to the relocated files. ESLint, Prettier, Vitest, coverage, and the production build passed after relocation. A syntax-tree comparison of all 229 JavaScript and JSX files found no changes beyond module paths and formatting.

## Deferred browser verification

The existing Playwright configuration and fixture are preserved. Browser automation is deferred to backend integration. Remaining browser-only checks include native focus trapping and restoration, Escape, keyboard order, clipboard, downloads, file selection, hash scrolling, reload persistence, responsive layout and visual RTL order.

## Remaining scope

The remaining gaps include full per-control verification, coverage targets, and browser-based layout and accessibility checks. Dashboard deliberately reuses the public article and news widgets. The writer retains its direct Tiptap controller integration. Dynamic category and policy labels have explicit catalog checks, and unexpected writer failures use localized fallback copy. Some older catalog keys still use English phrases as identifiers. Authentication, AI and publication workflows remain session-local frontend demonstrations.

## Executed quality checks

ESLint, Prettier format check, Vitest with and without coverage, the production build, and the Git whitespace check passed. Vitest passed 296 tests across 30 files. The production build emitted no chunk-size warning. Some Vitest workers emitted a Node experimental storage warning. The dedicated language-preference test passed with an isolated storage fixture.

| Metric | Measured | Target |
| --- | ---: | ---: |
| Statements | 87.87% | 95% |
| Branches | 85.16% | 90% |
| Functions | 86.67% | 95% |
| Lines | 88.82% | 95% |

The coverage targets remain open. The [per-file coverage gaps](coverage-gaps.md) identify uncovered lines, function locations, and branch alternatives. The generated HTML report is available at coverage/index.html after running npm run test:coverage.
