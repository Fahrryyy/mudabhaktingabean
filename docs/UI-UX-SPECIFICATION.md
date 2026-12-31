# UI/UX Specification
Public shell on **every** public route: skip link → topbar → sticky header → main → footer.
Navigation: Beranda · Profil (dropdown: Sambutan ketua, Profil & visi misi, Program) · Kegiatan · Berita · Video · Galeri · Kontak · button "Hubungi WA". On other routes, section links point to `/#id`. Active state marked. Mobile menu: toggle, Escape, closes on selection, focus returns.

## Homepage `/` — purpose: introduce and route. Order and composition
| # | Section | Desktop | Mobile |
|---|---|---|---|
|1|Topbar|Location link left, CMS pill right|Centred, pill hidden|
|2|Header|Translucent, 4.5rem|Full-width drop menu|
|3|Hero|Image only, pulled under header, clouds, 3 waves|Own crop, shorter frame|
|4|Welcome|Text + cut-out portrait|Stacked|
|5|Profile|Heading, history, values 01–03|Stacked|
|6|Vision, mission|White sheet with red top rule, as static|One column|
|7|Programs|12-column bento of six|One column|
|8|Agenda|Red band, ticket, notice box + "Lihat Kanal Resmi"|Ticket stacks|
|9|News|1 feature + 4 rows|Stacked|
|10|Video|Heading, player left, caption panel and archive button right|Stacked|
|11|Gallery|Mosaic of 6, category tags, archive bar|One column|
|12|CTA|Orange band with organic rings|Buttons full width|
|13|Footer|Four columns + copy row|Stacked|

Main actions: WhatsApp, read news, open gallery, watch video.

## Other public routes
| Route | Purpose and order | Actions | Responsive | Empty / error |
|---|---|---|---|---|
|`/berita`|Title, intro, feature, list, pagination at >12|Open article|3→1|"Belum ada berita."|
|`/berita/[slug]`|Back link, category, title, date if real, image, body, related|Share, back|Single column ≤ 48rem|Branded 404|
|`/agenda`|Routine, then upcoming dated, then past|Open detail|List|Existing "not yet announced" notice|
|`/agenda/[slug]`|Back, schedule, title, cover, description, location if known|Contact|Single column|404|
|`/galeri`|Title, year and category filters, photo grid, video, as `pages/galeri.html`|Filter, lightbox, open album|2–4 columns → 1–2|"No photos for this filter" + reset|
|`/galeri/[slug]`|Back, title, description, grid|Lightbox|As above|404|

All routes: skeleton while streaming; error boundary with retry.
[Q] `/agenda` and `/berita` have no static original: compose from homepage patterns and get owner approval.

## Admin
Visual identity: brand fonts and colours, cream canvas, white work surfaces, red primary action; dense and calm, no decorative art, no generic KPI tiles.
Shell: side navigation (drawer under 1024), page title, one primary action, logout.

| Route | Content | Key states |
|---|---|---|
|`/admin/login`|Email, password, back link|Error message, pending, not configured|
|`/admin/dashboard`|Drafts to finish, latest published, real counts|Empty prompts "write first news"|
|`.../berita`, `.../agenda`|Table (title, status, date), search; create/edit on own screen with draft/publish|Unsaved-change warning|
|`.../galeri`|Album list → photo manager: upload, caption, alt, reorder|Per-file progress|
|`.../video`|List and form with preview|Invalid URL|
|`.../media`|Grid, size, usage, delete|In-use block|
|`.../pengaturan`|Contact, social, maps, footer line|Field validation|
