import type { SavedMedia } from "@/types/media";

function getName(item: SavedMedia) {
  return (item.media_type === "movie" ? item.title : item.name) ?? "";
}

export function searchSavedMedia<T extends SavedMedia>(
  items: T[],
  query: string,
): T[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return items;

  return items.filter((item) =>
    [getName(item), item.notes, item.acquiredFrom, item.format].some((field) =>
      field?.toLowerCase().includes(needle),
    ),
  );
}
