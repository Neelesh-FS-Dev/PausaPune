"""Converts the exported legacy HTML pages into React (JSX) page components.

Run from the project root:  python3 scripts/html_to_jsx.py
Writes src/pages/*.jsx, src/components/layout/Navbar.jsx and Footer.jsx,
and src/data/products.js (one template shared by the six product pages).
"""
import json
import os
import re
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
        "param", "source", "track", "wbr"}

# Attribute names that differ between HTML and React.
ATTR_MAP = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex",
    "maxlength": "maxLength", "minlength": "minLength", "autocomplete": "autoComplete",
    "autofocus": "autoFocus", "crossorigin": "crossOrigin", "frameborder": "frameBorder",
    "allowfullscreen": "allowFullScreen", "playsinline": "playsInline",
    "referrerpolicy": "referrerPolicy", "fetchpriority": "fetchPriority",
    "inputmode": "inputMode", "readonly": "readOnly", "novalidate": "noValidate",
    "colspan": "colSpan", "rowspan": "rowSpan", "srcset": "srcSet", "charset": "charSet",
    "http-equiv": "httpEquiv", "enctype": "encType", "hreflang": "hrefLang",
}
# Attributes that only the legacy runtime reads. The React code does not need them.
DROP_ATTR = re.compile(r"^(data-w-id|data-wf-|data-collapse$|data-animation$|data-duration$|"
                       r"data-easing2?$|data-open-product$|data-w-|id$)")
DROP_ID = re.compile(r"^w-node-")
BOOL_ATTRS = {"required", "checked", "muted", "autoplay", "loop", "playsinline", "controls",
              "hidden", "disabled", "selected", "multiple", "allowfullscreen", "readonly",
              "novalidate", "autofocus", "playsinline"}

ROUTES = {
    "": "/", "index.html": "/",
    "about": "/about", "menu": "/menu", "shop": "/shop", "contact": "/contact",
    "checkout": "/checkout", "legal-page": "/legal",
}
PRODUCTS = ["nest", "snap", "drift", "ritual", "bloom", "afterglow"]
RESOURCES = ["style-guide", "changelog", "licenses", "instructions", "gsap-guide"]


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
                break

    def handle_data(self, data):
        self.stack[-1]["children"].append(data)


def find_tag(node, tag):
    if isinstance(node, str):
        return None
    if node["tag"] == tag:
        return node
    for child in node["children"]:
        found = find_tag(child, tag)
        if found:
            return found
    return None


def classes(node):
    return dict(node["attrs"]).get("class", "") or ""


def has_class(node, name):
    return name in classes(node).split()


def route_for(href):
    """Maps an exported legacy href to a route, or returns None for external/anchor links."""
    if href.startswith(("http", "mailto:", "tel:", "#")):
        return None
    name = re.sub(r"^(\.\.?/)+", "", href).rstrip("/")
    name = re.sub(r"\.html$", "", name)
    if name in ROUTES:
        return ROUTES[name]
    if name.startswith("product/"):
        name = name.split("/", 1)[1]
    if name.startswith("resources/"):
        name = name.split("/", 1)[1]
    if name in PRODUCTS:
        return "/product/" + name
    if name in RESOURCES:
        return "/resources/" + name
    raise ValueError("unmapped link: " + href)


def image_path(src):
    return re.sub(r"^(\.\.?/)*", "/", src)


def js_string(value):
    return json.dumps(value, ensure_ascii=False)


def jsx_attr_value(value):
    if '"' in value or "\\" in value or "\n" in value:
        return "{" + js_string(value) + "}"
    return '"' + value + '"'


def style_object(css):
    pairs = []
    for decl in css.split(";"):
        if ":" not in decl:
            continue
        key, val = decl.split(":", 1)
        key = key.strip()
        if key.startswith("--"):
            js_key = js_string(key)
        else:
            parts = key.split("-")
            js_key = parts[0] + "".join(p.capitalize() for p in parts[1:])
            if js_key.startswith("webkit") or js_key.startswith("moz"):
                js_key = js_key[0].upper() + js_key[1:]
        pairs.append(f"{js_key}: {js_string(val.strip())}")
    return "{{ " + ", ".join(pairs) + " }}"


class Converter:
    def __init__(self, nav_links_are_navlinks=False):
        self.nav = nav_links_are_navlinks
        self.imports = set()

    def attrs(self, node, in_nav):
        out = []
        tag = node["tag"]
        for name, value in node["attrs"]:
            if name == "class" and in_nav and "w--current" in (value or ""):
                # Navbar and nav links get their current state from the router.
                value = " ".join(c for c in value.split() if c != "w--current")
            if name in ("aria-current",) and in_nav:
                continue
            if name == "id" and value and DROP_ID.match(value):
                continue
            if DROP_ATTR.match(name):
                continue
            if name == "href" and tag == "a":
                route = route_for(value or "")
                if route:
                    value = route
            if name in ("src", "srcset", "poster") and value and ("images/" in value or value.startswith(("../", "./"))):
                if name == "srcset":
                    value = ", ".join(image_path(c.strip().split(" ")[0]) + (" " + c.strip().split(" ", 1)[1] if " " in c.strip() else "")
                                      for c in value.split(","))
                else:
                    value = image_path(value)
            if name == "style":
                out.append(f"style={{{style_object(value)}}}")
                continue
            if value is None or (name in BOOL_ATTRS and value == ""):
                out.append(ATTR_MAP.get(name, name) if name not in BOOL_ATTRS else name)
                continue
            js_name = ATTR_MAP.get(name, name)
            if ":" in js_name:
                js_name = js_name.replace(":", "")
                js_name = js_name[0] + js_name[1:].title().replace("-", "")
            elif "-" in js_name and not js_name.startswith(("data-", "aria-")):
                parts = js_name.split("-")
                js_name = parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:])
            out.append(f"{js_name}={jsx_attr_value(value)}")
        return out

    def element(self, node, depth, in_nav=False):
        pad = "  " * depth
        tag = node["tag"]
        in_nav = in_nav or has_class(node, "navbar")
        is_link = tag == "a" and any(n == "href" for n, _ in node["attrs"]) and route_for(dict(node["attrs"]).get("href") or "") is not None
        attrs = self.attrs(node, in_nav)
        name = tag
        if is_link:
            name = "NavLink" if in_nav else "Link"
            self.imports.add(name)
            href = dict(node["attrs"])["href"]
            to = route_for(href)
            attrs = [a for a in attrs if not a.startswith("href=")]
            attrs.insert(0, f'to="{to}"')
            if in_nav and to == "/":
                attrs.append("end")
            if in_nav and has_class(node, "w--current") or (in_nav and "className=" in " ".join(attrs)):
                attrs = self.nav_class(attrs)
        opening = f"<{name}" + ("".join(" " + a for a in attrs) if attrs else "")
        if tag in VOID and not node["children"]:
            return f"{pad}{opening} />"
        children = node["children"]
        if not children:
            return f"{pad}{opening}></{name}>"
        if len(children) == 1 and isinstance(children[0], str) and "\n" not in children[0] and len(children[0]) < 80:
            return f"{pad}{opening}>{self.text_inline(children[0])}</{name}>"
        inner = self.children(children, depth + 1, in_nav)
        return f"{pad}{opening}>\n{inner}\n{pad}</{name}>"

    def nav_class(self, attrs):
        """Turns a static className containing the current-page marker into a NavLink class function."""
        new = []
        for a in attrs:
            if a.startswith("className="):
                base = a[len('className="'):-1] if a.startswith('className="') else None
                if base is not None and "w--current" not in base:
                    new.append(a)
                    continue
                base = (base or "").replace(" w--current", "").replace("w--current", "").strip()
                new.append(f'className={{({{ isActive }}) => isActive ? "{base} w--current" : "{base}"}}')
            else:
                new.append(a)
        return new

    def text_inline(self, text):
        core = re.sub(r"\s+", " ", text).strip()
        if not core:
            return ""
        if re.search(r"[{}<>]", core):
            return "{" + js_string(core) + "}"
        return core

    def children(self, children, depth, in_nav=False):
        pad = "  " * depth
        lines = []
        for child in children:
            if isinstance(child, str):
                collapsed = re.sub(r"\s+", " ", child)
                if collapsed.strip() == "":
                    if collapsed == " ":
                        lines.append(pad + '{" "}')
                    continue
                if collapsed[0] == " ":
                    lines.append(pad + '{" "}')
                lines.append(pad + self.text_inline(collapsed))
                if collapsed[-1] == " ":
                    lines.append(pad + '{" "}')
            else:
                if child["tag"] == "script":
                    continue
                if child["tag"] == "style":
                    continue
                lines.append(self.element(child, depth, in_nav))
        return "\n".join(lines)


def serialize(node, conv, depth, in_nav=False):
    return conv.element(node, depth, in_nav)


def component(name, body_jsx, imports, extra_head=""):
    head = f"  {extra_head}\n" if extra_head else ""
    react_imports = sorted(i for i in imports if i in ("Link", "NavLink"))
    import_line = f'import {{ {", ".join(react_imports)} }} from "react-router";\n' if react_imports else ""
    return (f"{import_line}\nexport default function {name}() {{\n  return (\n    <>\n{head}"
            f"{body_jsx}\n    </>\n  );\n}}\n")


def read_page(filename):
    parser = Parser()
    with open(os.path.join(ROOT, filename), encoding="utf-8") as f:
        parser.feed(f.read())
    body = find_tag(parser.root, "body")
    wrapper = next(c for c in body["children"] if not isinstance(c, str) and has_class(c, "page_wrapper"))
    navbar = next(c for c in body["children"] if not isinstance(c, str) and has_class(c, "navbar"))
    title = find_tag(parser.root, "title")
    title_text = title["children"][0] if title and title["children"] else ""
    footers = [c for c in wrapper["children"] if not isinstance(c, str) and has_class(c, "footer")]
    footer = footers[-1]
    content = [c for c in wrapper["children"] if not isinstance(c, str) and c is not footer]
    return {"navbar": navbar, "footer": footer, "content": content, "title": title_text}
