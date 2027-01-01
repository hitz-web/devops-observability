# Complete Observability System

A DevOps portfolio project demonstrating application monitoring using Node.js, Prometheus, Grafana, and Docker.

## Architecture

```text
Node.js Application (Port 3000)
          |
          | /metrics
          v
Prometheus (Port 9090)
          |
          | Metrics
          v
Grafana (Port 3001)
          |
          v
Observability Dashboard
```

## Technologies Used

- Node.js and Express.js
- prom-client
- Docker
- Docker Compose
- Prometheus
- Grafana

## Features

- Application health monitoring
- Prometheus metrics endpoint
- HTTP request counter
- HTTP request duration histogram
- CPU and memory monitoring
- Real-time Grafana dashboards

## Project Structure

```text
devops-observability/
├── app/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── prometheus/
│   └── prometheus.yml
├── grafana/
├── docker-compose.yml
└── README.md
```

## Access Services

| Service | URL |
|---|---|
| Node.js | http://localhost:3000 |
| Health | http://localhost:3000/health |
| Metrics | http://localhost:3000/metrics |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 |

## Grafana Dashboard Panels

1. Node.js CPU Usage
2. HTTP Requests per Second
3. Node.js Memory Usage
4. HTTP Request Duration (P95)

## Run the Project

Start the Node.js application:

```bash
cd app
npm install
node server.js
```

In another terminal:

```bash
docker compose up -d
```

## Learning Outcomes

- Application monitoring
- Metrics collection
- Prometheus configuration
- Grafana dashboard creation
- Docker Compose orchestration

## Author

Hitesh Sonawane