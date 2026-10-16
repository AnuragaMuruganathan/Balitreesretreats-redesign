"""One-off converter: ../src/pages/*.html -> app/<route>/page.tsx (+ the icon sprite).

Run from next-site/:  python scripts/convert.py
"""
import json
import re
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
SRC = HERE.parent / "src"

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr", "use", "path", "circle", "rect"}
INLINE = {"a", "abbr", "b", "br", "code", "em", "i", "img", "small", "span", "strong", "svg", "sup", "sub", "time", "mark", "q", "s", "u", "Img", "Link", "label", "button", "input"}
ATTR = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex", "readonly": "readOnly",
    "maxlength": "maxLength", "minlength": "minLength", "autocomplete": "autoComplete",
    "referrerpolicy": "referrerPolicy", "allowfullscreen": "allowFullScreen", "fetchpriority": "fetchPriority",
    "srcset": "srcSet", "crossorigin": "crossOrigin", "novalidate": "noValidate", "inputmode": "inputMode",
    "datetime": "dateTime", "spellcheck": "spellCheck", "enctype": "encType", "frameborder": "frameBorder",
    "viewbox": "viewBox", "colspan": "colSpan", "rowspan": "rowSpan", "accept-charset": "acceptCharset",
    "checked": "defaultChecked", "selected": "defaultSelected", "contenteditable": "contentEditable",
}
ROUTES = {"index": "/"}


def route_of(stem):
    return ROUTES.get(stem, f"/{stem}/")


def camel(name):
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), name)


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


def style_obj(css):
    parts = []
    for decl in css.split(";"):
        if ":" not in decl:
            continue
        k, v = decl.split(":", 1)
        k, v = k.strip(), v.strip()
        key = k if k.startswith("--") else camel(k)
        parts.append(f"{js_str(key) if key.startswith('--') else key}: {js_str(v)}")
    return "{{ " + ", ".join(parts) + " }}"


def internal_href(href):
    m = re.match(r"^([\w-]+)\.html(#.*)?$", href)
    if not m:
        return None
    return route_of(m.group(1)) + (m.group(2) or "")


class Node:
    def __init__(self, tag, attrs=None):
        self.tag, self.attrs, self.children = tag, attrs or [], []


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs)
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return
        raise SystemExit(f"Unmatched </{tag}>")

    def handle_data(self, data):
        self.stack[-1].children.append(data)

    def handle_comment(self, data):
        self.stack[-1].children.append(Node("#comment", [("text", data)]))


def expand_shortcodes(html):
    def rep(m):
        parts = [p.strip() for p in m.group(1).split("|")]
        attrs = [f'data-img-name="{parts[0]}"']
        if len(parts) > 1 and parts[1]:
            attrs.append(f'data-img-alt="{parts[1]}"')
        if len(parts) > 2 and parts[2]:
            attrs.append(f'data-img-class="{parts[2]}"')
        if len(parts) > 3 and parts[3] == "eager":
            attrs.append("data-img-eager")
        return "<x-img " + " ".join(attrs) + "></x-img>"
    return re.sub(r"\[\[img (.+?)\]\]", rep, html)


class Emitter:
    def __init__(self):
        self.uses_link = self.uses_img = False

    def attrs(self, node):
        tag, out = node.tag, []
        a = dict(node.attrs)
        input_type = a.get("type", "text")
        for k, v in node.attrs:
            if tag == "a" and k == "href" and internal_href(v):
                v = internal_href(v)
            if isinstance(v, str) and v.startswith("assets/"):
                v = "/" + v
            if k == "style":
                out.append(f"style={style_obj(v)}")
                continue
            if tag == "input" and k == "value" and input_type not in ("radio", "checkbox", "submit", "button", "hidden"):
                k = "defaultValue"
            name = ATTR.get(k, k)
            if not (name.startswith("data-") or name.startswith("aria-")):
                name = camel(name) if "-" in name else name
            if v is None:
                if name.startswith("data-"):
                    out.append(f'{name}=""')
                else:
                    out.append(name)
            else:
                out.append(f"{name}={js_str(v)}")
        return out

    def text(self, s):
        s = re.sub(r"\s+", " ", s)
        return re.sub(r"[{}<>]", lambda m: "{" + js_str(m.group(0)) + "}", s)

    def children(self, node, depth):
        kids = [c for c in node.children if not (isinstance(c, Node) and c.tag == "#comment" and c.attrs[0][1].startswith("meta "))]
        out = []
        for i, c in enumerate(kids):
            prev = kids[i - 1] if i > 0 else None
            nxt = kids[i + 1] if i + 1 < len(kids) else None
            if isinstance(c, str):
                if not c.strip():
                    if prev is not None and nxt is not None and self.inline(prev) and self.inline(nxt):
                        out.append(("inline", '{" "}'))
                    continue
                body = self.text(c.strip())
                lead = c[0].isspace() and prev is not None
                trail = c[-1].isspace() and nxt is not None
                out.append(("inline", ('{" "}' if lead else "") + body + ('{" "}' if trail else "")))
            else:
                out.append(("block" if not self.inline(c) else "inline", self.node(c, depth)))
        return out

    def inline(self, c):
        if isinstance(c, str):
            return True
        return self.tagname(c) in INLINE

    def tagname(self, node):
        if node.tag == "x-img":
            return "Img"
        if node.tag == "a" and internal_href(dict(node.attrs).get("href", "") or ""):
            return "Link"
        return node.tag

    def node(self, node, depth):
        pad = "  " * depth
        if node.tag == "#comment":
            return f"{pad}{{/*{node.attrs[0][1]}*/}}"
        if node.tag == "x-img":
            self.uses_img = True
            a = dict(node.attrs)
            props = [f'name={js_str(a["data-img-name"])}']
            if "data-img-alt" in a:
                props.append(f'alt={js_str(a["data-img-alt"])}')
            if "data-img-class" in a:
                props.append(f'className={js_str(a["data-img-class"])}')
            if "data-img-eager" in a:
                props.append("eager")
            return f"{pad}<Img {' '.join(props)} />"
        tag = self.tagname(node)
        if tag == "Link":
            self.uses_link = True
        if node.tag == "textarea":
            text = "".join(c for c in node.children if isinstance(c, str))
            node = Node(node.tag, node.attrs + ([("defaultValue", text)] if text else []))
            node.children = []
        if node.tag == "select":
            sel = [o for o in node.children if isinstance(o, Node) and ("selected", None) in o.attrs]
            if sel:
                val = dict(sel[0].attrs).get("value") or "".join(t for t in sel[0].children if isinstance(t, str))
                node.attrs = node.attrs + [("defaultValue", val)]
                for o in sel:
                    o.attrs = [x for x in o.attrs if x[0] != "selected"]
        attrs = self.attrs(node)
        opener = f"<{tag}" + ("" if not attrs else " " + " ".join(attrs))
        if not node.children:
            return f"{pad}{opener} />"
        kids = self.children(node, depth + 1)
        if all(kind == "inline" for kind, _ in kids) and all("\n" not in s for _, s in kids):
            joined = "".join(s.strip() if s.startswith(" ") else s for _, s in kids)
            line = f"{pad}{opener}>{joined}</{tag}>"
            if len(line) <= 160:
                return line
        lines = [f"{pad}{opener}>"]
        for kind, s in kids:
            lines.append(s if s.startswith(pad + "  ") else pad + "  " + s.lstrip())
        lines.append(f"{pad}</{tag}>")
        return "\n".join(lines)


def component_name(stem):
    return "".join(p.capitalize() for p in stem.split("-")) + "Page"


def convert_page(path):
    raw = path.read_text(encoding="utf-8")
    m = re.match(r"\s*<!--meta (.+?) -->\s*", raw, re.S)
    meta = json.loads(m.group(1))
    tree = Tree()
    tree.feed(expand_shortcodes(raw[m.end():]))
    em = Emitter()
    body = "\n".join(s for _, s in em.children(tree.root, 3))
    stem = path.stem
    imports = []
    if em.uses_link:
        imports.append('import Link from "next/link";')
    imports.append('import type { Metadata } from "next";')
    if em.uses_img:
        imports.append('import Img from "@/components/Img";')
    imports.append('import { pageMetadata } from "@/lib/metadata";')
    og = meta.get("og", "img-20220522-wa0043")
    src = "\n".join(imports) + f"""

export const metadata: Metadata = pageMetadata({{
  title: {js_str(meta["title"])},
  description: {js_str(meta["description"])},
  path: {js_str(route_of(stem))},
  og: {js_str(og)},
}});

export default function {component_name(stem)}() {{
  return (
    <>
{body}
    </>
  );
}}
"""
    out = HERE / "app" / ("" if stem == "index" else stem) / "page.tsx"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(src, encoding="utf-8")
    print("wrote", out.relative_to(HERE), "nav:", meta.get("nav"))


def convert_sprite():
    header = (SRC / "partials" / "header.html").read_text(encoding="utf-8")
    svg = re.search(r"<svg width=\"0\".*?</svg>", header, re.S).group(0)
    tree = Tree()
    tree.feed(svg)
    body = Emitter().node(tree.root.children[0], 2)
    (HERE / "components" / "IconSprite.tsx").write_text(
        "/** Inline SVG symbol sprite; icons are used as <svg><use href=\"#i-name\" /></svg>. */\n"
        "export default function IconSprite() {\n  return (\n" + body + "\n  );\n}\n",
        encoding="utf-8")
    print("wrote components/IconSprite.tsx")


if __name__ == "__main__":
    for page in sorted((SRC / "pages").glob("*.html")):
        convert_page(page)
    convert_sprite()
