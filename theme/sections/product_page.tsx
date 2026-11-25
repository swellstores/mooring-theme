import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

// The product page, set like a well-made catalog entry. Left: the selected variant's photo (else the product's first)
// on a framed mat, marked for the platform script, which swaps it for the chosen variant's, with the other photos as
// small framed thumbnails in a column beside it (under it on phones). Right, on a cream card, a column of blocks the
// merchant orders, hides and adds to (2026-11-25, ui-kit ProductInfo: one product form for the price, options,
// purchase options, quantity and buy buttons wherever they sit). By default it is the layout from before blocks: the
// trail, the name in the heading face and the rating (only with a reviews app's) over a brass hairline, the price,
// options, purchase options, quantity (the theme's "Let shoppers choose a quantity" setting still hides it), buy
// buttons, the product's up-sells, its description, then folds for the bundle's items and the attributes; the
// merchant's own folds (collapsible rows), the description in a fold, text, promises and app blocks go anywhere between
// them. Folds that follow each other read as one ruled list. Everything about the product comes from the store; fixed
// words from Store text. Nothing without a product but the blocks. Only the page's own product (its address is the
// page's) has the page's h1 and the primary form. The retired fields are what blocks hold now (up-sells, the
// description fold, attributes, folds).
export const schema = {
  label: 'Product page',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'pairs', type: 'product_list', label: 'Pairs with (the product\'s up-sells)', max: 4, retired: true },
    { id: 'story_fold', type: 'select', label: 'Product description', options: ['full', 'fold'], retired: true },
    { id: 'show_attributes', type: 'select', label: 'Product attributes', options: ['show', 'hide'], retired: true },
    {
      id: 'shop_folds', type: 'list', label: 'Folds on every product (product facts belong in its description)', max: 4, retired: true,
      item: [
        { id: 'label', type: 'text', label: 'Fold title' },
        { id: 'words', type: 'textarea', label: 'Fold text' },
      ],
    },
  ],
  blocks: {
    types: [
      'product_breadcrumbs', 'product_title', 'product_rating', 'product_price', 'variant_picker', 'purchase_options', 'product_quantity', 'add_to_cart',
      'product_description', 'description_fold', 'bundle_fold', 'details_fold', 'product_stock', 'collapsible_row', 'text', 'pairs_with', 'promises', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'product_breadcrumbs' }, { type: 'product_title' }, { type: 'product_rating' }, { type: 'product_price' }, { type: 'variant_picker' },
      { type: 'purchase_options' }, { type: 'product_quantity' }, { type: 'add_to_cart' }, { type: 'pairs_with', props: { products: { from: 'up_sells', limit: 3 } } },
      { type: 'product_description' }, { type: 'bundle_fold' }, { type: 'details_fold' },
    ],
    required: ['add_to_cart'],
  },
} as const;

type Props = { blocks?: ReactElement[]; t: Translate; site?: SiteInfo; product?: ProductData | null };

export const styles = `
& .pp-gallery { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 16px; align-items: start; }
& .pp-gallery--one { grid-template-columns: minmax(0, 1fr); }
& .pp-thumbs { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
& .pp-thumbs a { display: block; padding: 3px; border: 1px solid var(--uk-color-line); background: var(--uk-color-surface); }
& .pp-thumbs a[aria-current] { border-color: var(--uk-color-accent); }
& .pp-mat { padding: clamp(8px, 1.4vw, 16px); background: var(--uk-color-surface); border: 1px solid var(--uk-color-line-strong); }
& .pp-card { padding: clamp(20px, 3vw, 40px); background: var(--uk-color-surface); border: 1px solid var(--uk-color-line); }
& .pp-card [data-block]:empty { display: none; }
& .pp-card .uk-product-info > div:not([data-block]):not(.uk-product-rows) { display: grid; gap: var(--uk-space-3); }
& .pp-card .uk-product-info > div:not([data-block]):not(.uk-product-rows)::after { content: ""; display: block; width: 56px; height: 2px; background: var(--uk-color-highlight); }
& .pp-card [data-block-type="product_breadcrumbs"] > div { margin-bottom: 0 !important; }
& .pp-card [data-block-type="product_title"] > .uk-heading { margin: 0 !important; font-family: var(--uk-font-heading); font-weight: 400; font-size: var(--uk-heading-lg); line-height: 1.18; letter-spacing: normal; color: var(--uk-color-heading); text-wrap: balance; }
& .pp-card [data-block-type="product_rating"] > p { margin: 0 !important; }
& .pp-card [data-block-type="product_rating"] .uk-stars { gap: 2px; color: var(--uk-color-highlight); }
& .pp-card [data-block-type="product_rating"] .uk-stars > svg { stroke: none; }
& .pp-card [data-block-type="product_rating"] .uk-stars > svg[fill="none"] { display: none; }
& .pp-card [data-block-type="pairs_with"] h2 { margin: 0 0 var(--uk-space-3) !important; font-family: var(--uk-font-heading); font-weight: 400 !important; font-size: var(--uk-text-md) !important; color: var(--uk-color-heading) !important; }
& .pp-card .uk-product-info > :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows) { border-top: 1px solid var(--uk-color-line); }
& .pp-card .uk-product-info > :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows):not(:empty) + :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows), & .pp-card .uk-product-info > :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows):not(:empty) + :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows):empty + :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows), & .pp-card .uk-product-info > :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows):not(:empty) + :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows):empty + :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows):empty + :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows) { margin-top: calc(-1 * var(--uk-space-5)); border-top: 0; }
& .pp-card .uk-product-info > :is([data-block-type="description_fold"], [data-block-type="bundle_fold"], [data-block-type="details_fold"], .uk-product-rows) summary { font-family: var(--uk-font-heading); font-weight: 400; letter-spacing: .04em; color: var(--uk-color-heading); }
& .pp-noqty [data-block-type="product_quantity"] { display: none; }
@media (max-width: 900px) { & .pp-gallery { grid-template-columns: minmax(0, 1fr); } & .pp-gallery > .pp-mat { order: -1; } & .pp-thumbs { grid-template-columns: repeat(auto-fill, minmax(64px, 1fr)); } }
@media (min-width: 901px) { & .pp-sticky { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 24px); } }
`;

export default function ProductPage(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>;
  const own = p.site?.page.kind === 'product' && item.url === p.site.page.path;
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  const ts = p.site?.theme_settings ?? {};
  const hidden = pricesHiddenFor(p.site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: ts.apply_page });
  // the theme setting "Let shoppers choose a quantity" (on unless turned off) hides the Quantity block wherever it sits
  const quantity = ts.buy_quantity !== false;
  return (
    <section style={{ padding: 'var(--uk-space-6) 0 var(--uk-section-md)' }}>
      <Container>
        <div className="uk-split" style={{ gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)', gap: 'clamp(28px, 5vw, 64px)', alignItems: 'start' }}>
          <div className="pp-sticky">
            <div className={photos.length > 1 ? 'pp-gallery' : 'pp-gallery pp-gallery--one'}>
              {photos.length > 1 ? (
                <ul className="pp-thumbs">
                  {photos.map((ph, i) => (
                    <li key={i}>
                      <a href={ph.url} data-site-photo="" aria-current={ph.url === main?.url ? 'true' : undefined}>
                        <span className="uk-media" style={{ aspectRatio: '1 / 1' }}>
                          <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes="96px" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="pp-mat">
                <div className="uk-media" style={{ aspectRatio: '1 / 1' }}>
                  {main ? (
                    <Image image={main} sizes="(max-width: 900px) calc(100vw - 72px), 520px" priority variantImage />
                  ) : (
                    <span style={{ display: 'inline-grid', color: 'var(--uk-color-text-subtle)' }}><Icon name="bag" size={72} /></span>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className={quantity ? 'pp-card' : 'pp-card pp-noqty'}>
            <ProductInfo product={item} primary={own} locale={p.site?.locale} pricesHidden={hidden} blocks={p.blocks} />
          </div>
        </div>
      </Container>
    </section>
  );
}
