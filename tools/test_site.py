"""Check generated files, profile links and QR targets without a browser."""
from html.parser import HTMLParser
from pathlib import Path
import unittest
from urllib.parse import urlparse

import build


class Elements(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.tags = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def find(self, kind, name, attribute):
        return [a.get(attribute) for t, a in self.tags
                if t == kind and name in a.get("class", "").split()]


class SiteTest(unittest.TestCase):
    def test_pages(self):
        slugs = [item[0] for item in build.PROFILES]
        self.assertEqual(len(set(slugs)), 5)
        self.assertEqual(set(build.LANGS), set(build.COPY))
        for lang in build.LANGS:
            with self.subTest(lang=lang):
                folder = build.ROOT / build.route(lang)
                path = folder / "index.html"
                source = path.read_text(encoding="utf-8")
                elements = Elements(source)
                self.assertEqual(elements.find("article", "pass", "id"), slugs)
                self.assertEqual(elements.find("a", "choice", "href"), ["#" + s for s in slugs])
                self.assertEqual(elements.find("button", "copy", "data-copy"), [p[2] for p in build.PROFILES])
                for slug, url in zip(slugs, elements.find("a", "code", "href"), strict=True):
                    self.assertEqual(url, build.ORIGIN + build.route(lang) + "#" + slug)
                    self.assertIn(build.qr(url), source)
                for tag, attrs in elements.tags:
                    resource = attrs.get("src") or attrs.get("href") or ""
                    if resource and not resource.startswith("#") and not urlparse(resource).netloc:
                        self.assertTrue((folder / resource).exists(), resource)
                    if tag == "option":
                        self.assertTrue((folder / attrs["value"] / "index.html").is_file())


if __name__ == "__main__":
    unittest.main()
