let allWordsCache: Set<string> | undefined;
let targetWordsCache: string[] | undefined;

async function loadWords(filename: string): Promise<string[]> {
  const response = await fetch(`/wheel-of-fortune/${filename}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${filename}: ${response.status}`);
  }

  const words = (await response.text())
    .split("\n")
    .map(word => word.trim().toUpperCase())
    .filter(word => /^[A-Z]{5,9}$/.test(word));
  if (words.length === 0) {
    throw new Error(`No playable words in ${filename}`);
  }
  return words;
}

export async function loadAllWords(): Promise<Set<string>> {
  allWordsCache ??= new Set(await loadWords("words.txt"));
  return allWordsCache;
}

export async function loadTargetWords(): Promise<string[]> {
  targetWordsCache ??= await loadWords("words_final.txt");
  return targetWordsCache;
}
