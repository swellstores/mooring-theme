import type { SectionContext, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// A product section's block: the product's attributes from the store (material, size, care), each name in italic
// beside its values, in a closed fold under "Details". Nothing without any.
export const schema = { label: 'Details in a fold', icon: 'list', fields: [] } as const;

type Props = { t: Translate; section?: SectionContext };

export default function DetailsFold({ t, section }: Props) {
  const item = sectionProduct(section);
  const attributes = item ? item.attributes.filter((a) => a.values.length) : [];
  if (!attributes.length) return null;
  return (
    <details className="uk-disclosure">
      <summary>{t('product_page.details')}<Icon name="chevron" size={18} /></summary>
      <dl style={{ display: 'grid', gridTemplateColumns: 'max-content minmax(0, 1fr)', gap: '8px 20px' }}>
        {attributes.map((a) => [
          <dt key={`${a.id}-n`} style={{ fontStyle: 'italic' }}>{a.name}</dt>,
          <dd key={`${a.id}-v`} style={{ margin: 0, color: 'var(--uk-color-ink)' }}>{a.values.join(', ')}</dd>,
        ])}
      </dl>
    </details>
  );
}
