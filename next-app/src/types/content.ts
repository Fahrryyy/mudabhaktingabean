export type ContentResource = "programs" | "articles" | "events" | "galleries" | "gallery_images" | "featured_videos" | "site_settings";
export const editorResources = new Set<ContentResource>(["programs", "articles", "events", "galleries", "gallery_images", "featured_videos"]);
export const adminResources = new Set<ContentResource>(["site_settings"]);
