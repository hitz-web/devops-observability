# Node.js Monitoring Application

This application is part of the Complete Observability System project. It demonstrates application monitoring using Node.js, Express, Prometheus, and Grafana.

## Technologies Used

- Node.js
- Express.js
- Prometheus
- prom-client
- Docker
- Grafana

## Application Endpoints

| Endpoint | Description |
|---|---|
| `/` | Application homepage |
| `/health` | Health check endpoint |
| `/metrics` | Exposes application metrics for Prometheus |

## Monitoring Metrics

The application exposes the following metrics:

- Node.js process CPU usage
- Process memory usage
- HTTP request count
- HTTP request duration
- Node.js runtime metrics

## Installation and Setup

### 1. Navigate to the application directory

```bash
cd app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the application

```bash
node server.js
```

The application runs at:

http://localhost:3000

## Testing Endpoints

Check application health:

```bash
curl http://localhost:3000/health
```

View application metrics:

```bash
curl http://localhost:3000/metrics
```

## Prometheus Integration

Prometheus collects application metrics from the `/metrics` endpoint at:

```text
http://host.docker.internal:3000/metrics
```

## Grafana Dashboard

Application metrics are visualized using Grafana dashboards.

![Observability Dashboard](../screenshots/observability-dashboard.png)

## Project Structure

```text
app/
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Learning Outcomes

- Implemented application health monitoring.
- Integrated Prometheus metrics using `prom-client`.
- Exposed custom HTTP request metrics.
- Prepared application metrics for visualization in Grafana.
- Integrated the application into a Docker-based monitoring environment.

## Author

**Hitesh Sonawane**

DevOps | Cloud Computing | AWS | Docker | Monitoring