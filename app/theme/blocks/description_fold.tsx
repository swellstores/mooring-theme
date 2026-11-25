import type { SectionContext, Translate } from 'ui-kit';
import { Icon, RichText, sectionProduct } from 'ui-kit';

// A product section's block: the product's description from the store in a fold under "Description", open at first,
// set with the folds around it. Nothing without a description.
export const schema = { label: 'Description in a fold', icon: 'text', fields: [] } as const;

type Props = { t: Translate; section?: SectionContext };

export default function DescriptionFold({ t, section }: Props) {
  const item = sectionProduct(section);
  if (!item?.description.length) return null;
  return (
    <details className="uk-disclosure" open>
      <summary>{t('product_page.description')}<Icon name="chevron" size={18} /></summary>
      <div style={{ color: 'var(--uk-color-text-muted)' }}><RichText value={item.description} /></div>
    </details>
  );
}
