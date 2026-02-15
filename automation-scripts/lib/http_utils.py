from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Optional

import requests


@dataclass
class StatusCheck:
    url: str
    status_code: Optional[int]
    ok: bool
    method: str
    error: Optional[str]
    checked_at: str


def check_url_status(
    url: str,
    timeout: int,
) -> StatusCheck:
    checked_at = datetime.now(timezone.utc).isoformat()
    session = requests.Session()
    try:
        head = session.head(url, timeout=timeout, allow_redirects=False)
        if head.status_code in (405, 501):
            raise requests.RequestException("HEAD not supported")
        return StatusCheck(
            url=url,
            status_code=head.status_code,
            ok=head.status_code == 200,
            method="HEAD",
            error=None,
            checked_at=checked_at,
        )
    except Exception:
        try:
            get = session.get(
                url,
                timeout=timeout,
                allow_redirects=False,
                stream=True,
            )
            get.close()
            return StatusCheck(
                url=url,
                status_code=get.status_code,
                ok=get.status_code == 200,
                method="GET",
                error=None,
                checked_at=checked_at,
            )
        except Exception as exc:
            return StatusCheck(
                url=url,
                status_code=None,
                ok=False,
                method="GET",
                error=str(exc),
                checked_at=checked_at,
            )
    finally:
        session.close()
