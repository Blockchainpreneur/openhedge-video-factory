# Serves upload files to the Studio tab (CORS + Private Network Access headers + Range). Localhost only.
import http.server, sys, os, re
os.chdir(sys.argv[1])
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Access-Control-Allow-Private-Network", "true"); self.send_header("Access-Control-Allow-Headers", "*"); self.send_header("Access-Control-Expose-Headers", "Content-Range, Content-Length")
        super().end_headers()
    def do_OPTIONS(self): self.send_response(204); self.end_headers()
    def log_message(self, *a): pass
    def do_GET(self):
        rng = self.headers.get("Range"); p = self.translate_path(self.path)
        m = re.match(r"bytes=(\d+)-(\d*)", rng or "")
        if not (m and os.path.isfile(p)): return super().do_GET()
        size = os.path.getsize(p); a = int(m.group(1)); b = min(int(m.group(2) or size-1), size-1)
        self.send_response(206); self.send_header("Content-Type", self.guess_type(p)); self.send_header("Content-Range", f"bytes {a}-{b}/{size}"); self.send_header("Content-Length", str(b-a+1)); self.end_headers()
        with open(p, "rb") as f:
            f.seek(a); left = b-a+1
            while left > 0:
                d = f.read(min(1<<20, left))
                if not d: break
                self.wfile.write(d); left -= len(d)
http.server.ThreadingHTTPServer(("127.0.0.1", 8799), H).serve_forever()
