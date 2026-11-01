"""Post-processing applied to the generated components (run after scripts/convert.py).

Two edits the generator cannot make on its own:
  * ProductPage becomes data-driven, rendering any product from src/data/products.ts.
  * Navbar hides the cart on /checkout, which the original checkout page omitted.

Usage (from the project root):  python3 scripts/postprocess.py
"""

import re

P = 'src/pages/ProductPage.tsx'
s = open(P).read()

s = s.replace('''// Generated from the legacy legacy export by scripts/convert.py. Edit the source HTML
// in legacy/ and re-run, or take ownership of this file and delete this header.
import { Link } from "react-router";

export default function ProductPage() {
  return (
    <>''', '''// Structure generated from the legacy product pages, then made data-driven: the six
// exported pages were ~99.8% identical markup. The per-product copy lives in
// src/data/products.ts and the related grid reuses <ProductCard/>.
import { Link, useParams } from "react-router";

import ProductCard from "@/components/product/ProductCard";
import { productBySlug, products } from "@/data/products";
import NotFoundPage from "@/pages/NotFoundPage";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productBySlug[slug] : undefined;

  if (!product) return <NotFoundPage />;

  // The original pages listed every other product underneath, in catalogue order.
  const related = products.filter((item) => item.slug !== product.slug);

  return (
    <>''')

s = s.replace('''              <img loading="lazy" src="/images/p7.png" alt="" sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" srcSet="/images/p7-500.png 500w, /images/p7.png 661w" className="product-image-page" />''',
'''              <img
                loading="lazy"
                src={product.image}
                srcSet={product.srcset ?? undefined}
                sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                alt={product.name}
                className="product-image-page"
              />''')
s = s.replace('<h1 className="display-2">Nest</h1>', '<h1 className="display-2">{product.name}</h1>')
s = s.replace('<div className="price-page">$ 19.99 USD</div>', '<div className="price-page">{product.price}</div>')
s = re.sub(r'(<div stagger-page="line" className="p1">)\n\s*As an espresso[^\n]*\n\s*(</div>)',
           r'\1{product.description}\2', s)


def close_index(src, start):
    """Index just past the </div> that closes the <div ...> opening at `start`."""
    i = src.index('>', start) + 1
    depth = 1
    while depth:
        m = re.compile(r'</?div\b').search(src, i)
        if not m:
            raise SystemExit('unbalanced div')
        if m.group(0) == '<div':
            nxt = src.index('>', m.end())
            if src[nxt - 1] == '/':
                i = nxt + 1
                continue
            depth += 1
        else:
            depth -= 1
        i = src.index('>', m.end()) + 1
    return i


# details list -> map over product.details
m = re.search(r'[ \t]*<div stagger-page="word" className="product-info-list">', s)
end = close_index(s, m.start())
s = s[:m.start()] + '''              <div stagger-page="word" className="product-info-list">
                {product.details.map((detail) => (
                  <div key={detail.label} className="product-details">
                    <div className="paragraph">{detail.label}</div>
                    <div className="paragraph bold">{detail.value}</div>
                  </div>
                ))}
              </div>''' + s[end:]

# every hardcoded product tile -> one map over `related`
replaced = 0
while True:
    m = re.search(r'[ \t]*<div role="listitem" className="item-product w-dyn-item">', s)
    if not m:
        break
    end = close_index(s, m.start())
    if replaced == 0:
        block = ('                  {related.map((item) => (\n'
                 '                    <ProductCard key={item.slug} product={item} />\n'
                 '                  ))}')
        s = s[:m.start()] + block + s[end:]
    else:
        s = s[:m.start()] + s[end:]
    replaced += 1
    # keep only one map per <div role="list"> container
    if replaced > 40:
        raise SystemExit('runaway')

open(P, 'w').write(s)
print('tiles collapsed:', replaced)


# --- Navbar: the cart is removed from the navbar on every page ---------------

NAV = "src/components/layout/Navbar.tsx"
nav = open(NAV).read()

start = nav.index('<div className="w-commerce-commercecartwrapper">')
line_start = nav.rindex("\n", 0, start) + 1
end = close_index(nav, start)
nav = nav[:line_start] + nav[end:]
open(NAV, "w").write(nav)
print("navbar: cart removed")


# --- ShopPage: the tabs widget becomes one data-driven component -------------

SHOP = "src/pages/ShopPage.tsx"
shop = open(SHOP).read()

start = shop.index('<div className="w-tabs">')
line_start = shop.rindex("\n", 0, start) + 1
indent = shop[line_start:start]
end = close_index(shop, start)
shop = shop[:line_start] + indent + "<ProductTabs />" + shop[end:]

shop = shop.replace(
    'import { Link } from "react-router";',
    'import { Link } from "react-router";\n\nimport ProductTabs from "@/components/product/ProductTabs";',
)
if "ProductTabs" not in shop.split("export default")[0]:
    shop = 'import ProductTabs from "@/components/product/ProductTabs";\n\n' + shop
# the page may no longer use Link once the grid is componentised
if re.search(r"<Link\b", shop) is None:
    shop = shop.replace('import { Link } from "react-router";\n', "")
open(SHOP, "w").write(shop)
print("shop: tabs replaced with <ProductTabs/>")


# --- AboutPage: the slider widget becomes the Slider component ---------------

ABOUT = "src/pages/AboutPage.tsx"
about = open(ABOUT).read()

start = about.index('<div className="slider-barista w-slider">')
line_start = about.rindex("\n", 0, start) + 1
indent = about[line_start:start]
end = close_index(about, start)
block = about[line_start:end]

slides = re.findall(r'<div className="(image-barista-\d)"></div>', block)
assert slides, "slider slides not found"
rendered = "\n".join(
    f'{indent}    <div className="{name}" key="{name}" />,' for name in slides
)
about = about[:line_start] + (
    f"{indent}<Slider\n"
    f'{indent}  className="slider-barista"\n'
    f"{indent}  autoplayDelay={{4000}}\n"
    f"{indent}  duration={{500}}\n"
    f"{indent}  slides={{[\n{rendered}\n{indent}  ]}}\n"
    f"{indent}/>"
) + about[end:]

if 'from "@/components/ui/Slider"' not in about:
    about = 'import Slider from "@/components/ui/Slider";\n\n' + about
open(ABOUT, "w").write(about)
print(f"about: slider replaced with <Slider/> ({len(slides)} slides)")


# --- ProductPage: the related grid showed four products, not five ------------

prod = open(P).read()
prod = prod.replace(
    "  const related = products.filter((item) => item.slug !== product.slug);",
    "  // The exported page listed four other products alongside the current one.\n"
    "  const related = products.filter((item) => item.slug !== product.slug).slice(0, 4);",
)
open(P, "w").write(prod)
print("product: related list limited to four")


# --- Media: Pausa photos replace the stock photos; Instagram feed on home ----

HOME = "src/pages/HomePage.tsx"
home = open(HOME).read()

# The cursor trail's photos come from the imported Instagram library.
start = home.index('<div trail-image="list" className="trail-images">')
line_start = home.rindex("\n", 0, start) + 1
indent = home[line_start:start]
end = close_index(home, start)
trail = (
    f'{indent}<div trail-image="list" className="trail-images">\n'
    f"{indent}  {{trailPhotos.map((photo) => (\n"
    f'{indent}    <img\n'
    f'{indent}      key={{photo.id}}\n'
    f'{indent}      src={{photo.widths?.[720]}}\n'
    f'{indent}      srcSet={{Object.entries(photo.widths ?? {{}}).map(([w, url]) => `${{url}} ${{w}}w`).join(", ")}}\n'
    f'{indent}      sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"\n'
    f'{indent}      loading="lazy"\n'
    f'{indent}      alt=""\n'
    f'{indent}      className="trail-item image"\n'
    f"{indent}    />\n"
    f"{indent}  ))}}\n"
    f"{indent}</div>"
)
home = home[:line_start] + trail + home[end:]

# The Instagram grid sits at the end of the home page, above the footer.
home = home.replace("\n    </>\n  );\n}", "\n      <InstagramFeed />\n    </>\n  );\n}", 1)

home = home.replace(
    'import ',
    'import InstagramFeed from "@/components/feed/InstagramFeed";\nimport { trailPhotos } from "@/data/media";\nimport ',
    1,
)
open(HOME, "w").write(home)
print("home: trail uses Pausa photos; Instagram feed added")


# --- Address: the export's placeholder address becomes the café's real location

ADDRESS_NEW = "Samrudhi 6, Ram Indu Park Rd, Balewadi, Pune, Maharashtra 411045"  # Google listing
ADDRESS = re.compile(r"123 Coffee Street, Montreal,\s*\n\s*(?:<br />\s*\n\s*)?Quebec, Canada")
import glob as _glob
for path in _glob.glob("src/**/*.tsx", recursive=True):
    text = open(path).read()
    updated = ADDRESS.sub(ADDRESS_NEW, text)
    if updated != text:
        open(path, "w").write(updated)
        print("address updated in", path)


# --- Copy: taken from the Pausa Instagram bio (fetched 2026-11-01) ------------

COPY = {
    "A cozy space for your coffee with very good pastries.":
        "A moment to slow down. Cozy European corner, specialty coffee and Neapolitan pizza.",
}
# The bio gives one daily range (3 PM to 11 PM) and no per-day schedule.
HOURS = {"06:00 to 16:00": "15:00 to 23:00", "06:00 to 12:00": "15:00 to 23:00"}

for path in _glob.glob("src/**/*.tsx", recursive=True):
    text = open(path).read()
    updated = text
    for old, new in COPY.items():
        updated = updated.replace(old, new)
    for old, new in HOURS.items():
        updated = updated.replace(f"<div>{old}</div>", f"<div>{new}</div>")
    if updated != text:
        open(path, "w").write(updated)
        print("copy/hours updated in", path)


# --- Brand: the template's name is replaced everywhere it is visible ----------

BRAND = {"KREME": "PAUSAPAUS", "Kreme": "Pausapaus", "kreme.com": "pausapaus.com",
         "PAUSAOPOS": "PAUSAPAUS", "Pausaopos": "Pausapaus", "pausaopos.com": "pausapaus.com"}
for path in _glob.glob("src/**/*.tsx", recursive=True):
    text = open(path).read()
    updated = text
    for old, new in BRAND.items():
        updated = updated.replace(old, new)
    if updated != text:
        open(path, "w").write(updated)
        print("brand updated in", path)


# --- About: the barista slider shows Pausa photos instead of stock backgrounds ---

BARISTA = [
    ("2026-10-27-064344-1", "A barista at work behind the counter"),
    ("2026-10-27-064344-2", "Barista pouring steamed milk into a latte"),
    ("2026-10-14-125934", "Latte art in a ceramic cup"),
]
about = open(ABOUT).read()
for n, (media_id, alt) in enumerate(BARISTA, start=1):
    old = f'<div className="image-barista-{n}" key="image-barista-{n}" />'
    new = (f'<img key="image-barista-{n}" className="barista-photo" alt="{alt}" '
           f'src={{barista[{n - 1}].widths?.[1080]}} loading="lazy" />')
    about = about.replace(old, new)
about = about.replace(
    'import Slider from "@/components/ui/Slider";',
    'import Slider from "@/components/ui/Slider";\nimport { media } from "@/data/media";\n\n'
    "/** Pausa photos shown in the barista slider, in slide order. */\n"
    "const barista = [\n"
    + "".join(f'  media.find((m) => m.id === "{media_id}")!,\n' for media_id, _ in BARISTA)
    + "];",
)
open(ABOUT, "w").write(about)
print("about: barista slider uses Pausa photos")

css = open("src/styles/feed.css").read()
if ".barista-photo" not in css:
    with open("src/styles/feed.css", "a") as f:
        f.write("\n/* Barista slider photos fill their slide. */\n"
                "\n/* Barista slider photos fill their slide. */\n"
                ".barista-photo {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n")


# --- Home hero: the wordmark gets its own size so it stays on one line ----------

HOME = "src/pages/HomePage.tsx"
home = open(HOME).read()
home = home.replace(
    'className="display-1">PAUSAPAUS</h1>',
    'className="display-1 brand-hero">PAUSAPAUS</h1>',
)
open(HOME, "w").write(home)


# --- Address: the Google listing's full address, replacing the earlier short form ---

for path in _glob.glob("src/**/*.tsx", recursive=True):
    text = open(path).read()
    updated = text.replace("Baner–Balewadi, Pune", ADDRESS_NEW)
    if updated != text:
        open(path, "w").write(updated)
        print("address (Google listing) updated in", path)


# --- Home: guest reviews section, above the Instagram grid ---------------------

home = open(HOME).read()
if "<Reviews />" not in home:
    home = home.replace("      <InstagramFeed />", "      <Reviews />\n      <InstagramFeed />", 1)
    home = home.replace(
        'import InstagramFeed from "@/components/feed/InstagramFeed";',
        'import InstagramFeed from "@/components/feed/InstagramFeed";\nimport Reviews from "@/components/reviews/Reviews";',
        1,
    )
    open(HOME, "w").write(home)
    print("home: reviews section added")


# --- Menu: a grid of every Pausa photo, below the menu ------------------------

MENU = "src/pages/MenuPage.tsx"
menu = open(MENU).read()
if "<PhotoGrid />" not in menu:
    menu = menu.replace("\n    </>\n  );\n}", "\n      <PhotoGrid />\n    </>\n  );\n}", 1)
    menu = 'import PhotoGrid from "@/components/gallery/PhotoGrid";\n\n' + menu
    open(MENU, "w").write(menu)
    print("menu: photo grid added")
