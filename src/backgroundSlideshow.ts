export interface ParsedSlideId {
  id: string;
  isFolder: boolean;
  fileName: string;
}

export function encodeSlideId(id: string, isFolder: boolean, fileName = "null"): string {
  return `${id}|${isFolder}|${fileName}`;
}

/**
 * Parses `<id>|<isFolder>|<fileName>` while preserving any `|` characters inside `fileName`.
 */
export function decodeSlideId(raw: string | null | undefined): ParsedSlideId | null {
  if (!raw) {
    return null;
  }
  const firstSep = raw.indexOf("|");
  if (firstSep <= 0) {
    return null;
  }
  const secondSep = raw.indexOf("|", firstSep + 1);
  if (secondSep === -1) {
    return null;
  }
  const id = raw.slice(0, firstSep);
  const isFolderStr = raw.slice(firstSep + 1, secondSep);
  const fileName = raw.slice(secondSep + 1);
  return {
    id,
    isFolder: isFolderStr === "true",
    fileName,
  };
}

/**
 * Unbiased Fisher-Yates shuffle in place.
 */
export function shuffleInPlace<T>(items: T[], random: () => number = Math.random): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
