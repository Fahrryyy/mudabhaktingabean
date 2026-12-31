# Component Architecture
| Component | Type | Responsibility |
|---|---|---|
|`Topbar`, `Footer`|Server|Settings-driven contact and links|
|`Header`|Server|Brand and link data|
|`MobileMenu`, `ProfilDropdown`, `ActiveLink`|Client|Menu state, keyboard|
|`Hero`|Server|Image and wave SVG; motion in CSS|
|`Welcome`, `Profile`, `VisionMission`, `Programs`|Server|Fixed content|
|`AgendaTicket`, `NewsFeature`, `NewsRow`, `VideoPanel`, `CtaBand`|Server|Typed props|
|`GalleryMosaic`|Server|Layout; renders buttons|
|`ArchiveFilters`, `Lightbox`|Client|Filter state, dialog|
|`Reveal`|Client|Scroll reveal; content visible without JS|
|`ui/Button`, `ui/Icon`, `ui/SectionHead`, `ui/EmptyState`|Server|Primitives; `Icon` uses the sprite|
|`admin/Shell`, `DataTable`, `ConfirmDialog`, `MediaPicker`, `*Form`|Mixed|Forms are client (RHF + Zod)|

Rules: one file per component (split `HomeSections.tsx`); Server by default; client islands small; no data fetching inside presentational components; no content literals in JSX; captions and alt come from data.
