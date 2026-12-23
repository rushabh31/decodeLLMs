"""Serve the local library during browser checks."""
from http.server import ThreadingHTTPServer


class AssetServer(ThreadingHTTPServer):
    """Queue concurrent cover and preview requests when all guides are visible."""

    request_queue_size = 256
