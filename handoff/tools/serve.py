#!/usr/bin/env python3
"""handoff/tools/serve.py: the local server for the check tools, stage 13 step 6.

    python3 handoff/tools/serve.py [port]        8765 when no port is given

`python3 -m http.server` keeps five connections waiting and drops the rest. A person never meets that; the tools open six pages at once
and do: on a clean clone registry-walk.js stopped twice on a timeout. This one keeps 128 waiting and tells the browser to store nothing.
It also answers many requests on one connection (D-346): with a connection for each, a few hundred page loads in a row used up the
computer's free ports, and the next page timed out though nothing was wrong with it."""
import functools
import http.server
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]


class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    disable_nagle_algorithm = True

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *args):
        pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 128


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    print(f'http://127.0.0.1:{port}/', flush=True)
    Server(('127.0.0.1', port), functools.partial(Handler, directory=str(ROOT))).serve_forever()
