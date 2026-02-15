from __future__ import annotations

import gzip
from io import BytesIO
from typing import List, Tuple

import requests
from lxml import etree


def _parse_xml(content: bytes) -> etree._Element:
    parser = etree.XMLParser(recover=True, resolve_entities=False)
    return etree.fromstring(content, parser=parser)


def _extract_loc_values(root: etree._Element, tag: str) -> List[str]:
    values: List[str] = []
    for loc in root.xpath(f".//*[local-name()='{tag}']/*[local-name()='loc']"):
        if loc.text:
            values.append(loc.text.strip())
    return values


def _maybe_decompress(content: bytes, url: str, headers: dict) -> bytes:
    content_type = headers.get("Content-Type", "")
    if url.endswith(".gz") or "application/gzip" in content_type:
        return gzip.decompress(content)
    return content


def fetch_sitemap(
    url: str,
    session: requests.Session,
    timeout: int,
) -> Tuple[List[str], List[str], str]:
    response = session.get(url, timeout=timeout)
    response.raise_for_status()
    content = _maybe_decompress(response.content, url, response.headers)
    root = _parse_xml(content)

    tag = etree.QName(root.tag).localname.lower()
    if tag == "sitemapindex":
        return _extract_loc_values(root, "sitemap"), [], "sitemapindex"
    if tag == "urlset":
        return [], _extract_loc_values(root, "url"), "urlset"
    return [], [], tag
