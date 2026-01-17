# Bun + React Full-Stack Template

A modern, production-ready full-stack template featuring Bun, React, TypeScript, Tailwind CSS, Shadcn UI, WebSocket support, Docker containerization, and automated GCP deployment with CI/CD.

## Features

- **Bun Runtime** - Fast JavaScript runtime and package manager
- **React 18** - Modern React with TypeScript
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - High-quality, customizable UI components
- **WebSocket Support** - Real-time bidirectional communication
- **Health Endpoint** - Production-ready monitoring endpoint
- **Docker** - Multi-stage build for optimized containers
- **GCP Cloud Run** - Automated deployment to Google Cloud Platform
- **CI/CD** - GitHub Actions for testing and deployment
- **TypeScript** - Full type safety across frontend and backend

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed on your system
- Docker (optional, for containerization)
- GCP account (optional, for cloud deployment)

### Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd <your-repo-name>
```

2. Install dependencies:
```bash
bun install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
bun run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
.
├── .github/
│   └── workflows/       # CI/CD workflows
│       ├── ci.yml       # Continuous Integration
│       ├── cd.yml       # Docker build and push
│       └── gcp-deploy.yml # GCP Cloud Run deployment
├── src/
│   ├── components/
│   │   └── ui/         # Shadcn UI components
│   ├── lib/
│   │   └── utils.ts    # Utility functions (cn helper)
│   ├── styles/
│   │   └── globals.css # Global styles with Tailwind
│   ├── App.tsx         # Main React application
│   ├── client.tsx      # Client entry point
│   └── server.tsx      # Bun server with API routes
├── Dockerfile          # Multi-stage Docker build
├── components.json     # Shadcn UI configuration
├── tailwind.config.js  # Tailwind configuration
└── package.json        # Project dependencies
```

## Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run build` - Build the client for production
- `bun run start` - Start production server
- `bun run typecheck` - Run TypeScript type checking
- `bun test` - Run tests

## Testing

The template includes sample tests using Bun's built-in test runner:

- `src/lib/utils.test.ts` - Tests for utility functions
- `src/App.test.tsx` - Tests for React components
- `src/server.test.ts` - Tests for API endpoints (automatically waits for server)

### Running Tests Locally

For unit tests only (no server required):
```bash
bun test src/lib/utils.test.ts src/App.test.tsx
```

For all tests including API tests:
```bash
# Start the server in one terminal
bun run start

# Run tests in another terminal
bun test
```

### CI/CD Testing

The CI pipeline automatically:
1. Builds the client
2. Starts the server in the background
3. Runs all tests including API endpoint tests
4. The server tests automatically wait for the server to be ready

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server health status, version, and environment information.

### Example API
```
GET /api/example
```
Example API endpoint demonstrating the pattern.

### WebSocket
```
WebSocket: ws://localhost:3000/ws
```
Real-time WebSocket connection for bidirectional communication.

## Adding Shadcn UI Components

This template includes Button and Card components. To add more:

```bash
# Install npx if you don't have it
bun install -g npx

# Add a new component
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add input
npx shadcn@latest add dialog
```

## Docker

### Build the image:
```bash
docker build -t bun-react-app .
```

### Run the container:
```bash
docker run -p 3000:3000 bun-react-app
```

### Health check:
The Docker container includes a health check that monitors the `/api/health` endpoint.

## GCP Deployment

This template includes automated deployment to Google Cloud Run.

### Setup GCP Deployment

1. **Create a GCP Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Required APIs**
   ```bash
   gcloud services enable cloudrun.googleapis.com
   gcloud services enable artifactregistry.googleapis.com
   gcloud services enable iam.googleapis.com
   gcloud services enable iamcredentials.googleapis.com
   ```

3. **Set up Workload Identity Federation**

   Follow [Google's guide](https://github.com/google-github-actions/auth#setup) to set up Workload Identity Federation for GitHub Actions.

4. **Configure GitHub Secrets**

   Add these secrets to your GitHub repository:
   - `GCP_PROJECT_ID` - Your GCP project ID
   - `GCP_WIF_PROVIDER` - Workload Identity Provider resource name
   - `GCP_WIF_SERVICE_ACCOUNT` - Service account email

5. **Deploy**

   Trigger deployment via:
   - Push to `main`/`master` branch (automatic)
   - Create a GitHub release (automatic)
   - Manual trigger via GitHub Actions tab

### Deployment Configuration

Edit `.github/workflows/gcp-deploy.yml` to customize:
- `SERVICE`: Your app name (default: `bun-react-app`)
- `REGION`: Cloud Run region (default: `us-central1`)
- `GAR_LOCATION`: Artifact Registry location (default: `us-central1`)
- Memory, CPU, and scaling settings

## CI/CD Pipeline

### Continuous Integration (CI)
Runs on every push and pull request:
- Install dependencies
- TypeScript type checking
- Build client
- Run tests

### Continuous Deployment (CD)
Builds and pushes Docker images to GitHub Container Registry on push to main/master.

### GCP Deployment
Deploys to Google Cloud Run on:
- Release creation
- Manual workflow dispatch (with environment selection)

## Customization

### Change App Name
1. Update `name` in `package.json`
2. Update `SERVICE` in `.github/workflows/gcp-deploy.yml`
3. Update Dockerfile labels (optional)

### Add Environment Variables
1. Add to `.env.example`
2. Add to GCP deployment: update `env_vars` in `.github/workflows/gcp-deploy.yml`

### Customize Tailwind
Edit `tailwind.config.js` to customize colors, spacing, etc.

### Add Database
For SQLite:
```typescript
import { Database } from "bun:sqlite";
const db = new Database("mydb.sqlite");
```

For PostgreSQL:
```typescript
import postgres from "postgres";
const sql = postgres(process.env.DATABASE_URL);
```

## WebSocket Usage

The template includes a working WebSocket implementation. Example client usage:

```typescript
const ws = new WebSocket('ws://localhost:3000/ws');

ws.onopen = () => {
  console.log('Connected');
  ws.send(JSON.stringify({ type: 'message', data: 'Hello!' }));
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Received:', data);
};
```

## Production Checklist

- [ ] Update app name in `package.json`
- [ ] Configure environment variables
- [ ] Set up GCP project and Workload Identity Federation
- [ ] Configure GitHub secrets
- [ ] Test health endpoint: `/api/health`
- [ ] Test Docker build locally
- [ ] Update README with your app-specific information
- [ ] Configure monitoring and alerting in GCP
- [ ] Set up custom domain (optional)
- [ ] Enable Cloud CDN (optional)

## Monitoring

### Health Endpoint
Monitor your app using the `/api/health` endpoint:
```bash
curl https://your-app.run.app/api/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": 1234567890,
  "version": "1.0.0",
  "gitSha": "abc123",
  "environment": "production"
}
```

### Cloud Run Metrics
View metrics in GCP Console:
- Request count and latency
- Container instance count
- CPU and memory utilization
- Error rates

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
