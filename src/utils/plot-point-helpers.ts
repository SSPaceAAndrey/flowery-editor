import { formatTranslation, translate } from '@i18n';
import type { ChapterIndex } from '@data';
import {
  PLOT_META_BY_CHAPTER,
  type PlotPointProperties,
} from '@data/plot-points';
import { chapterHelpers } from './data-helpers';

export function getChapterPlotPointMeta(
  chapter: ChapterIndex,
  value: number,
): PlotPointProperties | undefined {
  const chapterMeta = PLOT_META_BY_CHAPTER[
    chapter as keyof typeof PLOT_META_BY_CHAPTER
  ] as Record<number, PlotPointProperties> | undefined;

  return chapterMeta?.[value];
}

export function formatPlotPointLabel(
  chapter: ChapterIndex,
  value: number,
  meta: PlotPointProperties | undefined,
): string {
  if (!meta) return String(value);
  const name = translate(
    `plotPoints.${chapter}.${value}.displayName`,
    meta.displayName,
    undefined,
    chapter,
  );
  return meta.unused
    ? formatTranslation(translate('ui.field.plotUnused', '{name} (unused)'), {
        name,
      })
    : name;
}

export function getPlotPointLabel(
  chapter: ChapterIndex,
  value: number,
): string {
  return formatPlotPointLabel(
    chapter,
    value,
    getChapterPlotPointMeta(chapter, value),
  );
}

export function getChapterPlotPointValues(chapter: ChapterIndex): number[] {
  const plotPoints = chapterHelpers.getById(chapter).content.plotPoints;
  return Array.from(plotPoints).sort((a, b) => a - b);
}
