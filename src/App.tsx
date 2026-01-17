import React, { useState, useEffect } from 'react';

function App() {
  const [wsConnected, setWsConnected] = useState(false);
  const [apiHealth, setApiHealth] = useState<any>(null);

  useEffect(() => {
    // Check API health
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setApiHealth(data))
      .catch(err => console.error('Health check failed:', err));

    // Connect to WebSocket
    const ws = new WebSocket(`ws://${window.location.host}/ws`);

    ws.onopen = () => {
      console.log('WebSocket connected');
      setWsConnected(true);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      setWsConnected(false);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('WebSocket message:', data);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            Bun + React Template
          </h1>
          <p className="text-lg text-gray-600">
            A modern full-stack template with Bun, React, Tailwind CSS, and WebSocket support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-green-900">API Status</h2>
              <span className={`inline-flex h-3 w-3 rounded-full ${apiHealth ? 'bg-green-500' : 'bg-gray-300'}`} />
            </div>
            {apiHealth && (
              <div className="text-sm text-green-700 space-y-1">
                <p><span className="font-medium">Status:</span> {apiHealth.status}</p>
                <p><span className="font-medium">Version:</span> {apiHealth.version}</p>
                <p><span className="font-medium">Environment:</span> {apiHealth.environment}</p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-blue-900">WebSocket</h2>
              <span className={`inline-flex h-3 w-3 rounded-full ${wsConnected ? 'bg-green-500' : 'bg-gray-300'}`} />
            </div>
            <p className="text-sm text-blue-700">
              {wsConnected ? 'Connected' : 'Disconnected'}
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 space-y-3">
          <h2 className="text-xl font-semibold text-gray-900">Features</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Bun runtime for fast performance</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>React 18 with TypeScript</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Tailwind CSS for styling</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>WebSocket support for real-time features</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Health check endpoint</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>Docker containerization</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>GCP deployment ready</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-green-500">✓</span>
              <span>CI/CD pipeline</span>
            </li>
          </ul>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>Ready to build something amazing? Start by editing <code className="bg-gray-100 px-2 py-1 rounded">src/App.tsx</code></p>
        </div>
      </div>
    </div>
  );
}

export default App;
