import { useTranslation } from '@i18n';
import { Section, Card, Heading } from '@components';

interface SwatchProps {
  label: string;
  bgClass: string;
  border?: boolean;
  className?: string;
}

function Swatch({
  label,
  bgClass,
  border = true,
  className = '',
}: SwatchProps) {
  return (
    <div className={`flex flex-col items-center gap-1 ${className} w-20`}>
      <div
        title={label}
        aria-label={label}
        className={`w-14 h-14 ${bgClass} ${
          border ? 'border border-border' : ''
        } shadow-sm`}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}

interface ColorStateGroupProps {
  title: string;
  baseNames: readonly string[];
  stateSuffix: string;
  bgClasses: Record<string, string>;
}

function ColorStateGroup({
  title,
  baseNames,
  stateSuffix,
  bgClasses,
}: ColorStateGroupProps) {
  return (
    <div className="flex-1">
      <div className="text-xs text-text-2 font-bold uppercase tracking-wide mb-2">
        {title}
      </div>
      <div className="flex gap-2">
        {baseNames.map((baseName) => {
          const key = `${baseName}${stateSuffix ? `-${stateSuffix}` : ''}`;
          return <Swatch key={key} label={key} bgClass={bgClasses[key]} />;
        })}
      </div>
    </div>
  );
}

interface ColorFamilyProps {
  name: string;
  variants: readonly string[];
  bgClasses: Record<string, string>;
}

function ColorFamily({ name, variants, bgClasses }: ColorFamilyProps) {
  return (
    <div key={name} className="flex flex-col  gap-2">
      <div className="text-xs text-text-2 font-bold uppercase tracking-wide">
        {name}
      </div>
      <div className="flex gap-2">
        {variants.map((variant) => (
          <Swatch
            key={`${name}-${variant}`}
            label={variant === 'default' ? name : `${name}-${variant}`}
            bgClass={
              bgClasses[variant === 'default' ? name : `${name}-${variant}`]
            }
          />
        ))}
      </div>
    </div>
  );
}

const bgClasses: Record<string, string> = {
  'surface-1': 'bg-surface-1',
  'surface-2': 'bg-surface-2',
  'surface-3': 'bg-surface-3',
  'surface-4': 'bg-surface-4',
  'surface-1-hover': 'bg-surface-1-hover',
  'surface-2-hover': 'bg-surface-2-hover',
  'surface-3-hover': 'bg-surface-3-hover',
  'surface-4-hover': 'bg-surface-4-hover',
  'surface-1-active': 'bg-surface-1-active',
  'surface-2-active': 'bg-surface-2-active',
  'surface-3-active': 'bg-surface-3-active',
  'surface-4-active': 'bg-surface-4-active',

  gold: 'bg-gold',
  'gold-hover': 'bg-gold-hover',
  'gold-active': 'bg-gold-active',
  'gold-soft': 'bg-gold-soft',
  red: 'bg-red',
  'red-hover': 'bg-red-hover',
  'red-active': 'bg-red-active',
  'red-soft': 'bg-red-soft',

  blue: 'bg-blue',
  'blue-hover': 'bg-blue-hover',
  'blue-active': 'bg-blue-active',
  'blue-soft': 'bg-blue-soft',

  pink: 'bg-pink',
  'pink-hover': 'bg-pink-hover',
  'pink-active': 'bg-pink-active',
  'pink-soft': 'bg-pink-soft',

  green: 'bg-green',
  'green-hover': 'bg-green-hover',
  'green-active': 'bg-green-active',
  'green-soft': 'bg-green-soft',

  yellow: 'bg-yellow',
  'yellow-hover': 'bg-yellow-hover',
  'yellow-active': 'bg-yellow-active',
  'yellow-soft': 'bg-yellow-soft',

  'editor-neutral-950': 'bg-editor-neutral-950',
  'editor-neutral-900': 'bg-editor-neutral-900',
  'editor-neutral-800': 'bg-editor-neutral-800',
  'editor-neutral-700': 'bg-editor-neutral-700',
  'editor-neutral-600': 'bg-editor-neutral-600',
  'editor-neutral-500': 'bg-editor-neutral-500',
  'editor-neutral-400': 'bg-editor-neutral-400',
  'editor-neutral-300': 'bg-editor-neutral-300',
  'editor-neutral-200': 'bg-editor-neutral-200',
  'editor-neutral-100': 'bg-editor-neutral-100',
  'editor-neutral-50': 'bg-editor-neutral-50',
};

const surfaceLevels = [
  'surface-1',
  'surface-2',
  'surface-3',
  'surface-4',
] as const;

const accentColors = [
  'gold',
  'red',
  'blue',
  'pink',
  'green',
  'yellow',
] as const;
const accentVariants = ['default', 'hover', 'active', 'soft'] as const;

const editorNeutralLevels = [
  950, 900, 800, 700, 600, 500, 400, 300, 200, 100, 50,
] as const;

export function DevtoolsColors() {
  const { t } = useTranslation();
  return (
    <div className="page">
      <Section>
        <Card className="flex flex-col gap-4 p-6">
          <Heading level={4}>
            {t('ui.devtools.surface-colors', 'Surface Colors')}
          </Heading>
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <ColorStateGroup
                title={t('ui.devtools.default', 'Default')}
                baseNames={surfaceLevels}
                stateSuffix=""
                bgClasses={bgClasses}
              />
              <ColorStateGroup
                title={t('ui.devtools.hover', 'Hover')}
                baseNames={surfaceLevels}
                stateSuffix="hover"
                bgClasses={bgClasses}
              />
              <ColorStateGroup
                title={t('ui.devtools.active', 'Active')}
                baseNames={surfaceLevels}
                stateSuffix="active"
                bgClasses={bgClasses}
              />
            </div>
          </div>
        </Card>
      </Section>

      <Section>
        <Card className="flex flex-col gap-4 p-6">
          <Heading level={4}>
            {t('ui.devtools.accent-colors', 'Accent Colors')}
          </Heading>
          <div className="flex flex-wrap gap-6">
            {accentColors.map((color) => (
              <ColorFamily
                key={color}
                name={color}
                variants={accentVariants}
                bgClasses={bgClasses}
              />
            ))}
          </div>
        </Card>
      </Section>

      <Section>
        <Card className="flex flex-col gap-4 p-6">
          <Heading level={4}>
            {t('ui.devtools.neutral-scale', 'Neutral Scale')}
          </Heading>
          <div className="flex flex-wrap gap-6">
            {editorNeutralLevels.map((v) => {
              const key = `editor-neutral-${v}`;
              return <Swatch key={key} label={key} bgClass={bgClasses[key]} />;
            })}
          </div>
        </Card>
      </Section>

      <Section>
        <Card className="flex flex-col gap-4 p-6">
          <Heading level={4}>{t('ui.devtools.text', 'Text')}</Heading>
          <div className="p-3 bg-surface-1 border border-border flex justify-between">
            <div>
              <p className="text-text-1">
                {t('ui.devtools.text-1-primary-text', 'text-1 — Primary text')}
              </p>
              <p className="text-text-2">
                {t(
                  'ui.devtools.text-2-secondary-text',
                  'text-2 — Secondary text',
                )}
              </p>
              <p className="text-text-3">
                {t(
                  'ui.devtools.text-3-muted-disabled-text',
                  'text-3 — Muted/disabled text',
                )}
              </p>
            </div>
            <div className="font-bold">
              <p className="text-text-1">
                {t('ui.devtools.text-1-primary-text', 'text-1 — Primary text')}
              </p>
              <p className="text-text-2">
                {t(
                  'ui.devtools.text-2-secondary-text',
                  'text-2 — Secondary text',
                )}
              </p>
              <p className="text-text-3">
                {t(
                  'ui.devtools.text-3-muted-disabled-text',
                  'text-3 — Muted/disabled text',
                )}
              </p>
            </div>
            <div className="font-mono">
              <p className="text-text-1">
                {t(
                  'ui.devtools.text-1-primary-text-mono',
                  'text-1 — Primary text mono',
                )}
              </p>
              <p className="text-text-2">
                {t(
                  'ui.devtools.text-2-secondary-text-mono',
                  'text-2 — Secondary text mono',
                )}
              </p>
              <p className="text-text-3">
                {t(
                  'ui.devtools.text-3-muted-disabled-text-mono',
                  'text-3 — Muted/disabled text mono',
                )}
              </p>
            </div>
            <div className="font-mono font-bold">
              <p className="text-text-1">
                {t(
                  'ui.devtools.text-1-primary-text-mono',
                  'text-1 — Primary text mono',
                )}
              </p>
              <p className="text-text-2">
                {t(
                  'ui.devtools.text-2-secondary-text-mono',
                  'text-2 — Secondary text mono',
                )}
              </p>
              <p className="text-text-3">
                {t(
                  'ui.devtools.text-3-muted-disabled-text-mono',
                  'text-3 — Muted/disabled text mono',
                )}
              </p>
            </div>
          </div>
        </Card>
      </Section>

      <Section>
        <Card className="flex flex-col gap-4 p-6">
          <Heading level={4}>
            {t(
              'ui.devtools.border-divider-overlay',
              'Border, Divider & Overlay',
            )}
          </Heading>
          <div className="flex flex-col gap-3">
            <div className="p-3 bg-surface-1">
              <div className="text-xs text-text-2 font-bold uppercase tracking-wide mb-2">
                {t('ui.devtools.border', 'Border')}
              </div>
              <div className="h-12 border border-border" />
            </div>
            <div className="p-3 bg-surface-1">
              <div className="text-xs text-text-2 font-bold uppercase tracking-wide mb-2">
                {t('ui.devtools.divider', 'Divider')}
              </div>
              <div className="border-t border-divider" />
            </div>
            <div className="p-3 bg-surface-1">
              <div className="text-xs text-text-2 font-bold uppercase tracking-wide mb-2">
                {t('ui.devtools.overlay', 'Overlay')}
              </div>
              <div className="relative h-20 overflow-hidden border border-border">
                <div className="absolute inset-0 flex items-center justify-center text-text-2">
                  {t('ui.devtools.background-content', 'Background content')}
                </div>
                <div className="absolute inset-0 bg-overlay" />
              </div>
            </div>
          </div>
        </Card>
      </Section>
    </div>
  );
}
