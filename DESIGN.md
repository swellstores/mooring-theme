# Classic theme: design brief

Display name: **Mooring** (in `swell.json` only). One of four free themes beside Tide; free themes differ by style, not by category structure. Plan: `wave/dev/docs/round3/theme-lineup.md`.

## Style

Classic, warm and homely: a well-kept shop rather than a magazine. Serif type for everything (no sans), a parchment ground with cream cards, deep navy bands at the top and bottom, and brass hairlines, diamonds and frame corners. Photos sit in picture frames (a mat, an inner rule) and category pictures in arch-topped frames. Corners are almost square (2 to 4 px). Motion is limited to hover states.

How it stays apart from Nacre (editorial luxury, also serif): Nacre is bone and black with full-bleed photos, a display serif with a geometric sans and tall cards. Mooring is parchment and navy with framed photos, square cards on cream mats, centered captions, a book-like serif pairing and letter-like copy.

## Tokens

- **Colors:** ground `#f5ecdc`, cards `#fbf6ec`, parchment bands `#ebdfc9`, ink `#2e2419`, headings `#2a1d13`, muted text `#5f4f3f` (6.7:1), accent navy `#20375a` (buttons, links), bands `#1d3150`, brass `#8a5f1f` (decoration, 4.8:1), sale brick `#9a3a20`.
- **Type:** Libre Baskerville (headings, nav and eyebrows, 400 and 700 with italics) and Lora (body, 400 to 600 with italics), both Google Fonts under the OFL.
- **Shape:** square product photos, centered card text, uppercase tracked buttons, 48 px buttons.

## Sections

| Section | Data |
|---|---|
| `framed_hero` | Merchant words; the photo upload, else the first top category's image |
| `featured_products` | Store products (newest, best selling, a category, up-sells, related) |
| `collection_shelf` | Store categories and their images |
| `story_split` | Merchant words and photo (a letter with a drop cap) |
| `promise_band` | Merchant notes (no claims in the sample copy) |
| `collection_intro` | The page's category: trail, name, description, image, subcategories |
| `product_catalog` | The category's products, filters, sort, pages; subcategory links in a sidebar |
| `product_page` | The product: photos, then a card of blocks (ProductInfo, 2026-11-25): the core product blocks with its own `description_fold`, `bundle_fold` and `details_fold`; merchant text, folds (collapsible rows) and app blocks |

Everything else (cart, search, account, blog, pages, policies, 404, header, footer, newsletter) is the core's, styled by the tokens. Header and footer are the core sections with navy colors set in the groups.

Theme settings (`settings_content.json`): `sticky_header` (read by the core header), `cards_hover_photo`, `cards_color_dots`, `cards_badges`, `cards_add_button`, `buy_quantity`.

Store text: `product_page.description`, `product_page.details`, `catalog.browse`, `catalog.refine`.

## Gaps

- No demo store yet: the listing previews come from the mock catalog (stand-in photo tiles) and `theme.listing.demo_url` is unset.
- No photo zoom, quick view or sticky add-to-cart bar.
- The header is the core's centered header; a classic two-row header with a utility line would need a core option.
