# Interaction verification

Passed evidence refers to a Vitest assertion on a domain outcome or a rendered interaction. Coverage gaps are listed in the coverage report separately. Browser runs are deferred to backend integration.

| Surface | Vitest evidence | Remaining verification |
| --- | --- | --- |
| Public navigation and landing | Login and registration links, landing navigation and section targets, localized skip link and main focus on activation | Real native skip-link keyboard and viewport behavior, hash scrolling, sticky header, focus order, narrow layouts |
| Language switcher | Live language and direction changes, preference storage, catalog key parity, Arabic route headings | Reload in a real browser, screen-reader pronunciation, page-by-page layout and text fit |
| Workspace navigation and visitor | Profile links and active states, discover links, publishing and admin updates, missing records and route recovery | Mobile drawer, Escape and focus restoration, native skip-link keyboard and viewport behavior, browser back and scroll behavior |
| Login and sign-up | Login form and mock navigation, registration schema, password strength and registration service | Password visibility and every registration input combination through rendered controls, autofill and keyboard navigation |
| Dashboard and My Articles | Dynamic article state, workspace filters and actions, rendered Dashboard draft filtering and preview dismissal, edit links, mock publishing | Complete control-state inventory, table overflow and responsive alignment |
| Writer | Editor workflow, citations, selections, analysis, draft and publication cases in ArticleWriterPage tests, writer service cases, structural Markdown escaping, and download link cleanup when activation succeeds or throws | Real rich-text selection, clipboard, downloads, native dialogs, mobile panels and screen reader behavior |
| Article details | Structured content and references, author and return routes, invalid IDs and fallback content | Native clipboard confirmation, external link behavior and bidirectional content rendering |
| Explore and journalist profiles | Discovery filters, article and journalist selection, route and profile synchronization, Arabic category search | Full mobile filter interaction, RTL alignment and visual order |
| Trending News | Filter behavior, rendered Dashboard category changes and selected-item fact checking, rendered request failure, retry, dismissal, pending request reuse, and stale-result handling | Refresh and loading across all controls, native dialogs, keyboard interaction |
| Sources | Policy reducer, search and export logic, drawer edit defaults, cancellation, linked validation errors, Arabic category search, localized CSV with formula protection, rendered add, policy change, keyboard tab selection, and deletion | Native download, additional validation combinations, drawer focus and RTL placement |
| Admin | Rendered duplicate email rejection and credential-free creation, journalist form validation and directory mutations, public data synchronization and deletion protections | Complete pagination and validation combinations, drawer focus and keyboard behavior |
| Profile Settings | Schema and reducer behavior, header update, journalist-state independence, bilingual password validation, simulated submission and visibility control | Full photo selection, cancel and cleanup flows, password form submission, native file picker |
| Global search, notifications, logout and legal text | Search is disabled as a demo control. Logout and legal labels communicate unavailability. Notifications are presentational. | Future product integration |
| Mock authentication, AI, publication and analysis | Existing tests exercise local simulations and explicitly unavailable actions | Real service outcomes and failure modes belong to backend integration |

Localized route recovery was exercised after both a lazy import rejection and a render failure. The table groups controls by workflow. It remains an incomplete individual-control inventory.
