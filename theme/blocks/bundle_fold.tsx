import type { SectionContext, Translate } from 'ui-kit';
import { Icon, sectionProduct } from 'ui-kit';

// A product section's block: a bundle's items (how many of each, linked when sold on their own) in a fold, open at
// first. Nothing for a product that isn't a bundle.
export const schema = { label: 'Bundle items in a fold', icon: 'package', fields: [] } as const;

type Props = { t: Translate; section?: SectionContext };

export default function BundleFold({ t, section }: Props) {
  const item = sectionProduct(section);
  if (!item?.bundle.length || !t('product.bundle')) return null;
  return (
    <details className="uk-disclosure" open>
      <summary>{t('product.bundle')}<Icon name="chevron" size={18} /></summary>
      <ul style={{ display: 'grid', gap: 6, padding: 0, listStyle: 'none' }}>
        {item.bundle.map((b, i) => <li key={i}>{`${b.quantity} × `}{b.url ? <a href={b.url} style={{ color: 'inherit', textUnderlineOffset: 3 }}>{b.name}</a> : b.name}</li>)}
      </ul>
    </details>
  );
}
