export const RUSSIAN_GAME_TRANSLATIONS = {
  basic: { name: 'Базовый перевод', chapters: [1, 2, 3, 4, 5] },
  'Cozy Inn': { name: 'Cozy Inn', chapters: [1, 3, 4, 5] },
  DarkgoD: { name: 'DarkgoD', chapters: [1, 3] },
  English: { name: 'English (оригинал)', chapters: [1, 2, 3, 4, 5] },
  Japanese: { name: '日本語', chapters: [1, 2, 3, 4, 5] },
  DumpyCats: { name: 'Dumpy Cats', chapters: [1, 2, 3, 4, 5] },
  Harlemin: { name: 'Harlemin', chapters: [3] },
  LazyDesman: { name: 'Lazy Desman', chapters: [1, 2, 3, 4, 5] },
  'Tales&Stories': { name: 'Tales&Stories', chapters: [1, 2] },
  TheMysticSword: { name: 'TheMysticSword', chapters: [1, 2] },
  ymain: { name: 'Y114', chapters: [5] },
} as const satisfies Record<
  string,
  { name: string; chapters: readonly number[] }
>;

export type RussianGameTranslation = keyof typeof RUSSIAN_GAME_TRANSLATIONS;

export function isRussianGameTranslation(
  value: unknown,
): value is RussianGameTranslation {
  return (
    typeof value === 'string' && Object.hasOwn(RUSSIAN_GAME_TRANSLATIONS, value)
  );
}
