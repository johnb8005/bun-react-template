import type { ServerWebSocket } from 'bun';

// WebSocket connection management
interface WSData {
  userId: string;
}

const connections = new Set<ServerWebSocket<WSData>>();

function broadcast(message: any, excludeWs?: ServerWebSocket<WSData>) {
  const messageStr = JSON.stringify(message);
  for (const ws of connections) {
    if (ws !== excludeWs && ws.readyState === 1) {
      ws.send(messageStr);
    }
  }
}

const server = Bun.serve<WSData>({
  port: process.env.PORT || 3000,
  async fetch(req, server) {
    const url = new URL(req.url);

    // WebSocket upgrade
    if (url.pathname === '/ws') {
      const userId = url.searchParams.get('userId') || `user-${Math.random().toString(36).substr(2, 9)}`;

      const upgraded = server.upgrade(req, {
        data: { userId }
      });

      if (upgraded) {
        return undefined;
      }
      return new Response('WebSocket upgrade failed', { status: 400 });
    }

    // API routes
    if (url.pathname.startsWith('/api/')) {
      // Health check endpoint
      if (url.pathname === '/api/health' && req.method === 'GET') {
        return new Response(JSON.stringify({
          status: 'ok',
          timestamp: Date.now(),
          version: process.env.GIT_VERSION || '1.0.0',
          gitSha: process.env.GIT_SHA || 'unknown',
          environment: process.env.NODE_ENV || 'development'
        }), {
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Example API endpoint
      if (url.pathname === '/api/example' && req.method === 'GET') {
        return new Response(JSON.stringify({
          message: 'Hello from the API!'
        }), {
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // 404 for unknown API routes
      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Serve static files - bundle client on-the-fly for hot reload
    if (url.pathname === '/client.js') {
      const result = await Bun.build({
        entrypoints: ['./src/client.tsx'],
        target: 'browser',
      });

      if (result.outputs.length > 0) {
        return new Response(result.outputs[0], {
          headers: { 'Content-Type': 'application/javascript' }
        });
      }

      return new Response('Error building client', { status: 500 });
    }

    // Serve main page
    const html = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Bun + React Template</title>
          <style>
            ${await Bun.file('src/styles/globals.css').text()}
          </style>
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body>
          <div id="root"></div>
          <script type="module" src="/client.js"></script>
        </body>
      </html>
    `;

    return new Response(html, {
      headers: { 'Content-Type': 'text/html' }
    });
  },
  websocket: {
    open(ws) {
      const { userId } = ws.data;
      connections.add(ws);

      console.log(`User ${userId} connected`);

      // Notify others about new user
      broadcast({
        type: 'user:joined',
        userId
      }, ws);

      // Send current users to the new connection
      const userIds = Array.from(connections).map(c => c.data.userId);
      ws.send(JSON.stringify({
        type: 'users:list',
        userIds
      }));
    },
    message(ws, message) {
      const { userId } = ws.data;
      let data;

      try {
        data = JSON.parse(message.toString());
      } catch (e) {
        console.error('Invalid WebSocket message:', e);
        return;
      }

      // Echo back messages (replace with your logic)
      broadcast({
        type: 'message',
        userId,
        data
      }, ws);
    },
    close(ws) {
      const { userId } = ws.data;
      connections.delete(ws);

      console.log(`User ${userId} disconnected`);

      // Notify others about user leaving
      broadcast({
        type: 'user:left',
        userId
      });
    }
  }
});

console.log(`🚀 Server running at http://localhost:${server.port}`);
