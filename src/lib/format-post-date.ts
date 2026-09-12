/** Short list date — matches landing Writing rows (e.g. Sep 2025). */
export function formatPostDate(publishedAt: string) {
  try {
    const date = new Date(
      publishedAt.includes("T") ? publishedAt : `${publishedAt}T00:00:00`,
    );
    return date.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return publishedAt;
  }
}

/** Long article date — e.g. September 11, 2025. */
export function formatPostDateLong(publishedAt: string) {
  try {
    const date = new Date(
      publishedAt.includes("T") ? publishedAt : `${publishedAt}T00:00:00`,
    );
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return publishedAt;
  }
}
