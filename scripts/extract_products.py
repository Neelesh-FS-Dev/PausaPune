"""Extracts the per-product fields from the legacy product pages into src/data/products.ts.

The six exported product pages were ~99.8% identical, so React renders them from one
template (src/pages/ProductPage.jsx) plus the data this script produces.
"""
import json
import os
import re
import glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORDER = ["nest", "snap", "drift", "ritual", "bloom", "afterglow"]

from convert import clean_asset_name  # same rename rule the HTML conversion uses


def asset(name):
    return "/images/" + clean_asset_name(name)


def text(html):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html)).strip()


def extract(path):
    with open(path, encoding="utf-8") as f:
        s = f.read()
    slug = re.sub(r".*product-|\.html", "", path)
    hero = re.search(r'class="product-container page">.*?<img[^>]*src="\.\./images/([^"]+)"[^>]*'
                     r'(?:srcset="([^"]*)")?[^>]*class="product-image-page"', s, re.S)
    img = re.search(r'class="product-container page">.*?<img[^>]*src="\.\./images/([^"]+)"', s, re.S).group(1)
    srcset = re.search(r'class="product-container page">.*?<img[^>]*srcset="([^"]*)"', s, re.S)
    name = re.search(r'class="product-title-page">\s*<h1[^>]*>([^<]*)</h1>', s).group(1).strip()
    price = text(re.search(r'class="price-page">([^<]*)<', s).group(1))
    desc = text(re.search(r'stagger-page="line" class="p1">(.*?)</div>', s, re.S).group(1))
    details = [(text(a), text(b)) for a, b in re.findall(
        r'<div class="product-details"><div class="paragraph">(.*?)</div>'
        r'<div class="paragraph bold">(.*?)</div>', s, re.S)]
    # The roast label shown under the name on product cards.
    roast = re.search(r'Roasting profile:</div>\s*<div class="paragraph bold">([^<]*)<', s)
    return {
        "slug": slug,
        "name": name,
        "price": price,
        "description": desc,
        "image": asset(img),
        "srcset": ", ".join(
            asset(part.split()[0].replace("../images/", "")) +
            (" " + part.split(None, 1)[1] if len(part.split(None, 1)) > 1 else "")
            for part in (c.strip() for c in srcset.group(1).split(",")) if part
        ) if srcset else None,
        "roast": text(roast.group(1)) if roast else "",
        "details": [{"label": k, "value": v} for k, v in details],
    }


def main():
    products = {}
    for path in glob.glob(os.path.join(ROOT, "legacy", "product-*.html")):
        p = extract(path)
        products[p["slug"]] = p
    ordered = [products[s] for s in ORDER if s in products]
    body = json.dumps(ordered, indent=2, ensure_ascii=False)
    out = (
        "// Generated from the legacy product pages by scripts/extract_products.py.\n"
        "// The six exported pages were ~99.8% identical markup; only these fields\n"
        "// differed, so React renders them all from src/pages/ProductPage.tsx.\n\n"
        "export interface ProductDetail {\n"
        "  label: string;\n"
        "  value: string;\n"
        "}\n\n"
        "export interface Product {\n"
        "  slug: string;\n"
        "  name: string;\n"
        "  price: string;\n"
        "  description: string;\n"
        "  image: string;\n"
        "  srcset: string | null;\n"
        "  roast: string;\n"
        "  details: ProductDetail[];\n"
        "}\n\n"
        f"export const products: Product[] = {body};\n\n"
        "export const productBySlug: Record<string, Product> = Object.fromEntries(\n"
        "  products.map((product) => [product.slug, product]),\n"
        ");\n"
    )
    dest = os.path.join(ROOT, "src", "data", "products.ts")
    with open(dest, "w", encoding="utf-8") as f:
        f.write(out)
    print(f"wrote {dest} with {len(ordered)} products")
    for p in ordered:
        print(" ", p["slug"], p["name"], p["price"], len(p["details"]), "details", p["image"])


if __name__ == "__main__":
    main()
