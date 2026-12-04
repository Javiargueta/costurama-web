# Servidor local que imita a Cloudflare Pages: /servicio-tecnico sirve servicio-tecnico.html
import http.server, os, sys

class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        local = self.translate_path(path)
        if not os.path.exists(local) and os.path.exists(local + '.html'):
            self.path = path + '.html' + (self.path[len(path):] if len(self.path) > len(path) else '')
        return super().send_head()

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
port = int(sys.argv[1]) if len(sys.argv) > 1 else 5510
http.server.ThreadingHTTPServer(('', port), Handler).serve_forever()
