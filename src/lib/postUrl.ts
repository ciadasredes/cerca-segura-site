export const BLOG_BASE = "/blog";

export interface PostLike {
  slug?: string;
  id?: string;
  data?: {
    slug?: string;
  };
}

export function getPostUrl(post: PostLike | string): string {
  const rawSlug =
    typeof post === "string"
      ? post
      : post?.data?.slug || post?.slug || post?.id || "";

  const cleanSlug = String(rawSlug)
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .replace(/^blog\//, "");

  return cleanSlug ? `${BLOG_BASE}/${cleanSlug}` : BLOG_BASE;
}

export default getPostUrl;
