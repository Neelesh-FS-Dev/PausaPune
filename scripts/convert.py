"""Converts the legacy legacy HTML export into React + TypeScript components.

Usage (from the project root):  python3 scripts/convert.py

Reads legacy/*.html and writes:
  src/components/layout/Navbar.tsx   shared nav, extracted once instead of 18 copies
  src/components/layout/Footer.tsx   shared footer, same
  src/pages/<Name>.tsx               the page-specific sections
  src/pages/ProductPage.tsx is hand-written and driven by src/data/products.ts.
"""
import json
import os
import re
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEGACY = os.path.join(ROOT, "legacy")

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
        "param", "source", "track", "wbr"}

ATTR_MAP = {
    # HTML attributes React spells differently.
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex",
    "maxlength": "maxLength", "minlength": "minLength", "autocomplete": "autoComplete",
    "autofocus": "autoFocus", "crossorigin": "crossOrigin", "srcset": "srcSet",
    "charset": "charSet", "contenteditable": "contentEditable",
    "inputmode": "inputMode", "readonly": "readOnly", "novalidate": "noValidate",
    "enctype": "encType", "hreflang": "hrefLang", "usemap": "useMap",
    "datetime": "dateTime", "spellcheck": "spellCheck",
    "autocapitalize": "autoCapitalize", "accept-charset": "acceptCharset",
    "colspan": "colSpan", "rowspan": "rowSpan", "referrerpolicy": "referrerPolicy",
    "fetchpriority": "fetchPriority", "allowfullscreen": "allowFullScreen",
    "frameborder": "frameBorder", "playsinline": "playsInline",
    # SVG attributes. HTMLParser lowercases attribute names, so the camel-cased
    # SVG spellings have to be restored explicitly.
    "viewbox": "viewBox", "clip-rule": "clipRule", "fill-rule": "fillRule",
    "clippath": "clipPath", "stroke-width": "strokeWidth",
    "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
    "stroke-dasharray": "strokeDasharray", "stop-color": "stopColor",
    "stop-opacity": "stopOpacity", "fill-opacity": "fillOpacity",
    "stroke-opacity": "strokeOpacity", "text-anchor": "textAnchor",
    "font-family": "fontFamily", "font-size": "fontSize", "font-weight": "fontWeight",
    "gradientunits": "gradientUnits", "patternunits": "patternUnits",
    "maskunits": "maskUnits", "preserveaspectratio": "preserveAspectRatio",
    "xlink:href": "xlinkHref", "xmlns:xlink": "xmlnsXlink",
    "xml:space": "xmlSpace", "xml:lang": "xmlLang",
}

# Attributes only the old legacy runtime consumed.
DROP_ATTR = re.compile(
    r"^("
    r"data-w-id$|data-wf-|data-wf--|data-w-|data-node-type$|data-commerce-|"
    r"data-collapse$|data-animation$|data-duration$|data-duration-in$|data-duration-out$|"
    r"data-easing2?$|data-open-product$|data-loading-text$|data-default-text$|"
    r"data-subscription-text$|data-current$|data-autoplay|data-delay$|data-wait$|"
    r"data-infinite$|data-disable-swipe$|data-hide-arrows$|data-nav-spacing$|"
    r"aria-current$"
    r")"
)

# Props React types as numbers; emitted as {0} rather than "0".
NUMERIC_ATTRS = {"tabindex", "maxlength", "minlength", "rows", "cols",
                 "colspan", "rowspan", "size", "span", "start"}
# `value` is only valid on form-ish elements; the export also put it on <a>.
VALUE_TAGS = {"input", "option", "textarea", "button", "select", "li", "progress",
              "meter", "param", "data"}

BOOL_ATTRS = {"required", "checked", "muted", "autoplay", "loop", "controls", "hidden",
              "disabled", "selected", "multiple", "allowfullscreen", "readonly",
              "novalidate", "autofocus", "playsinline", "default", "reversed", "async", "defer"}

ROUTES = {"": "/", "index": "/", "about": "/about", "menu": "/menu", "shop": "/shop",
          "contact": "/contact", "checkout": "/checkout", "legal-page": "/legal"}
PRODUCTS = ["nest", "snap", "drift", "ritual", "bloom", "afterglow"]
RESOURCES = ["style-guide", "changelog", "licenses", "instructions", "gsap-guide"]

PAGES = {
    "index.html": "HomePage", "about.html": "AboutPage", "menu.html": "MenuPage",
    "shop.html": "ShopPage", "contact.html": "ContactPage", "checkout.html": "CheckoutPage",
    "legal-page.html": "LegalPage",
    "resources-style-guide.html": "StyleGuidePage",
    "resources-changelog.html": "ChangelogPage",
    "resources-licenses.html": "LicensesPage",
    "resources-instructions.html": "InstructionsPage",
    "resources-gsap-guide.html": "GsapGuidePage",
    # Rendered by one data-driven template; see src/pages/ProductPage.tsx.
    "product-nest.html": "ProductPage",
}

def clean_asset_name(name: str) -> str:
    """legacy upload name -> the kebab-case name the files in public/images use.

    Drops the 24-hex upload id, turns "-p-800" into "-800", and lower-cases and
    hyphenates the rest, so the legacy HTML can be regenerated without any state.
    """
    base = re.sub(r"^[0-9a-f]{24}_", "", name)
    stem, ext = os.path.splitext(base)
    if name.startswith("legacy-badge-"):
        return re.sub(r"^legacy-badge-(icon|text)-d2\.[0-9a-f]+\.svg$", r"badge-\1.svg", name)
    stem = re.sub(r"-p-(\d+)$", r"-\1", stem)
    stem = re.sub(r"[\s_]+", "-", stem).lower()
    stem = re.sub(r"-{2,}", "-", stem)
    return stem + ext.lower()


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = {"tag": "root", "attrs": [], "children": []}
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = {"tag": tag, "attrs": attrs, "children": []}
        self.stack[-1]["children"].append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1]["children"].append({"tag": tag, "attrs": attrs, "children": []})

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i]["tag"] == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1]["children"].append(data)


def find(node, tag):
    if isinstance(node, str):
        return None
    if node["tag"] == tag:
        return node
    for child in node["children"]:
        hit = find(child, tag)
        if hit:
            return hit
    return None


def cls(node):
    return dict(node["attrs"]).get("class") or ""


def has_class(node, name):
    return name in cls(node).split()


def route_for(href):
    if href is None or href.startswith(("http://", "https://", "mailto:", "tel:", "#", "javascript:")):
        return None
    name = re.sub(r"^(\.\.?/)+", "", href).rstrip("/")
    name = re.sub(r"\.html$", "", name)
    name = name.split("?")[0]
    if name in ROUTES:
        return ROUTES[name]
    short = name.split("/")[-1]
    if short in PRODUCTS:
        return "/product/" + short
    if short in RESOURCES:
        return "/resources/" + short
    if short in ROUTES:
        return ROUTES[short]
    raise ValueError(f"unmapped href: {href!r}")


def asset(url):
    """Rewrites a legacy relative asset URL to a path under /public."""
    path = re.sub(r"^(\.\.?/)+", "", url)
    if not path.startswith("images/"):
        return url
    name = path[len("images/"):]
    return "/images/" + clean_asset_name(name)


def jstr(value):
    return json.dumps(value, ensure_ascii=False)


def attr_value(value):
    if '"' in value or "\\" in value or "\n" in value or "{" in value or "}" in value:
        return "{" + jstr(value) + "}"
    return '"' + value + '"'


def style_props(css):
    pairs = []
    for decl in css.split(";"):
        if ":" not in decl:
            continue
        key, val = decl.split(":", 1)
        key, val = key.strip(), val.strip()
        if not key:
            continue
        if key.startswith("--"):
            js_key = jstr(key)
        else:
            # Vendor prefixes: React wants WebkitFoo/MozFoo/OFoo but msFoo (lower m).
            prefix = ""
            for vendor, camel in (("-webkit-", "Webkit"), ("-moz-", "Moz"),
                                  ("-ms-", "ms"), ("-o-", "O")):
                if key.startswith(vendor):
                    prefix, key = camel, key[len(vendor):]
                    break
            head, *rest = key.split("-")
            js_key = head + "".join(p[:1].upper() + p[1:] for p in rest)
            if prefix:
                js_key = prefix + js_key[:1].upper() + js_key[1:]
        pairs.append(f"{js_key}: {jstr(val)}")
    return "{{ " + ", ".join(pairs) + " }}"


def react_attr_name(name):
    """Maps an HTML attribute to its JSX spelling.

    Only the attributes React actually renames are rewritten. Everything else is
    passed through verbatim -- in particular the hyphenated custom attributes
    (stagger-scroll, tag-slide, trail-image...) that the animation engine selects
    on. Camel-casing those would stop them reaching the DOM.
    """
    return ATTR_MAP.get(name, name)


class Converter:
    def __init__(self):
        self.needs = set()

    def attrs(self, node, in_nav):
        out = []
        tag = node["tag"]
        for name, value in node["attrs"]:
            if DROP_ATTR.match(name):
                continue
            # `id="w-node-..."` looks like runtime noise but the stylesheet targets
            # these ids directly for grid placement (justify-self, place-self), so
            # dropping them breaks the layout.
            if name == "class":
                parts = [c for c in (value or "").split() if c != "w--current"]
                value = " ".join(parts)
                if not value:
                    continue
            if name == "style":
                out.append(f"style={style_props(value)}")
                continue
            if name == "href" and tag == "a":
                route = route_for(value)
                if route is not None:
                    continue  # handled by Link/NavLink below
            if name in ("src", "poster") and value:
                value = asset(value)
            if name == "srcset" and value:
                parts = []
                for cand in value.split(","):
                    cand = cand.strip()
                    if not cand:
                        continue
                    bits = cand.split(None, 1)
                    parts.append(asset(bits[0]) + (" " + bits[1] if len(bits) > 1 else ""))
                value = ", ".join(parts)
            if name == "value" and tag not in VALUE_TAGS:
                continue
            if value is None or (name in BOOL_ATTRS and value in ("", name)):
                out.append(react_attr_name(name))
                continue
            if name in NUMERIC_ATTRS and re.fullmatch(r"-?\d+", value or ""):
                out.append(f"{react_attr_name(name)}={{{value}}}")
                continue
            out.append(f"{react_attr_name(name)}={attr_value(value)}")
        return out

    def element(self, node, depth, in_nav=False):
        pad = "  " * depth
        tag = node["tag"]
        if tag in ("script", "style"):
            return None
        # The commerce cart templates carry <img> tags with no src, which the
        # legacy runtime used to fill in. Without it they are just broken images.
        if tag == "img" and not (dict(node["attrs"]).get("src") or "").strip():
            return None
        in_nav = in_nav or has_class(node, "navbar") or has_class(node, "nav-menu")
        href = dict(node["attrs"]).get("href")
        route = route_for(href) if tag == "a" else None
        attrs = self.attrs(node, in_nav)
        name = tag

        if route is not None:
            # Plain Link throughout: the export rendered no active-page styling,
            # so NavLink's `w--current` class would add a highlight the design
            # never had.
            name = "Link"
            self.needs.add(name)
            attrs = [f'to="{route}"'] + attrs

        opening = f"<{name}" + "".join(" " + a for a in attrs)
        kids = [k for k in node["children"] if not (isinstance(k, dict) and k["tag"] in ("script", "style"))]
        if tag in VOID and not kids:
            return f"{pad}{opening} />"
        if not kids:
            return f"{pad}{opening}></{name}>"
        if len(kids) == 1 and isinstance(kids[0], str):
            inline = re.sub(r"\s+", " ", kids[0]).strip()
            if inline and len(inline) < 90:
                return f"{pad}{opening}>{self.inline_text(inline)}</{name}>"
            if not inline:
                return f"{pad}{opening}></{name}>"
        inner = self.children(kids, depth + 1, in_nav)
        if not inner.strip():
            return f"{pad}{opening}></{name}>"
        return f"{pad}{opening}>\n{inner}\n{pad}</{name}>"

    def inline_text(self, text):
        if re.search(r"[{}<>]", text):
            return "{" + jstr(text) + "}"
        return text

    def children(self, kids, depth, in_nav):
        pad = "  " * depth
        lines = []
        for kid in kids:
            if isinstance(kid, str):
                collapsed = re.sub(r"\s+", " ", kid)
                if not collapsed.strip():
                    continue
                lines.append(pad + self.inline_text(collapsed.strip()))
            else:
                rendered = self.element(kid, depth, in_nav)
                if rendered:
                    lines.append(rendered)
        return "\n".join(lines)


def page_parts(filename):
    parser = Parser()
    with open(os.path.join(LEGACY, filename), encoding="utf-8") as f:
        parser.feed(f.read())
    body = find(parser.root, "body")
    top = [c for c in body["children"] if not isinstance(c, str)]
    navbar = next(c for c in top if has_class(c, "navbar"))
    wrapper = next(c for c in top if has_class(c, "page_wrapper"))
    blocks = [c for c in wrapper["children"] if not isinstance(c, str) and c["tag"] != "script"]
    footer = next((b for b in reversed(blocks) if has_class(b, "footer")), None)
    sections = [b for b in blocks if b is not footer]
    title = find(parser.root, "title")
    return {
        "navbar": navbar,
        "footer": footer,
        "sections": sections,
        "title": (title["children"][0].strip() if title and title["children"] else ""),
    }


HEADER = "// Generated from the legacy legacy export by scripts/convert.py. Edit the source HTML\n" \
         "// in legacy/ and re-run, or take ownership of this file and delete this header.\n"


def write_component(path, name, nodes, needs, wrap_fragment=True):
    conv_imports = sorted(n for n in needs if n in ("Link", "NavLink"))
    imports = f'import {{ {", ".join(conv_imports)} }} from "react-router";\n\n' if conv_imports else ""
    if len(nodes) == 1 and not wrap_fragment:
        body = nodes[0]
        jsx = body
    else:
        jsx = "\n".join(nodes)
    inner = re.sub(r"^", "  ", jsx, flags=re.M) if False else jsx
    out = (f"{HEADER}{imports}export default function {name}() {{\n"
           f"  return (\n    <>\n{inner}\n    </>\n  );\n}}\n")
    with open(path, "w", encoding="utf-8") as f:
        f.write(out)


def main():
    os.makedirs(os.path.join(ROOT, "src", "pages"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "src", "components", "layout"), exist_ok=True)

    # Navbar and footer are identical across pages apart from the active link,
    # which react-router's NavLink now derives from the URL. Extract once.
    home = page_parts("index.html")
    nav_conv = Converter()
    nav_jsx = nav_conv.element(home["navbar"], 3)
    write_component(os.path.join(ROOT, "src", "components", "layout", "Navbar.tsx"),
                    "Navbar", [nav_jsx], nav_conv.needs)

    foot_conv = Converter()
    foot_jsx = foot_conv.element(home["footer"], 3)
    write_component(os.path.join(ROOT, "src", "components", "layout", "Footer.tsx"),
                    "Footer", [foot_jsx], foot_conv.needs)

    report = []
    for filename, comp in PAGES.items():
        parts = page_parts(filename)
        conv = Converter()
        nodes = [n for n in (conv.element(s, 3) for s in parts["sections"]) if n]
        dest = os.path.join(ROOT, "src", "pages", comp + ".tsx")
        write_component(dest, comp, nodes, conv.needs)
        report.append((comp, parts["title"], len(nodes), os.path.getsize(dest)))

    print(f"{'component':22} {'sections':>8} {'bytes':>8}  title")
    for comp, title, n, size in report:
        print(f"{comp:22} {n:>8} {size:>8}  {title}")


if __name__ == "__main__":
    main()
