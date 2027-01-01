# Complete Observability System

A DevOps portfolio project demonstrating real-time application monitoring and observability using Node.js, Prometheus, Grafana, and Docker Compose.

## Architecture

```text
             Node.js Application
                  Port 3000
                      |
                      | /metrics
                      v
                 Prometheus
                  Port 9090
                      |
                      | Metrics Data
                      v
                   Grafana
                  Port 3001
                      |
                      v
            Observability Dashboard
```

## Technologies Used

- **Node.js & Express** – Application and HTTP endpoints
- **Prometheus** – Metrics collection and monitoring
- **Grafana** – Monitoring dashboards and visualization
- **Docker** – Containerization
- **Docker Compose** – Multi-container orchestration
- **PromQL** – Querying monitoring metrics

## Application Endpoints

| Endpoint | Purpose |
|---|---|
| `/` | Application homepage |
| `/health` | Application health check |
| `/metrics` | Prometheus metrics endpoint |

## Monitoring Metrics

The application exposes:

- Node.js CPU usage
- Process memory usage
- HTTP request count
- HTTP request duration
- Node.js runtime metrics

## Run the Project

### 1. Start the Node.js application

```bash
cd app
npm install
node server.js
```

### 2. Start Prometheus and Grafana

From the project root directory:

```bash
docker compose up -d
```

### 3. Access the services

- Node.js: http://localhost:3000
- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001

### 4. Stop the containers

```bash
docker compose down
```

## Grafana Dashboard

The dashboard visualizes application performance and monitoring metrics, including CPU usage, HTTP requests per second, and memory usage.

## Project Objectives

- Understand application monitoring and observability.
- Collect application metrics using Prometheus.
- Visualize performance metrics using Grafana.
- Run monitoring services using Docker Compose.
- Monitor application health and HTTP activity.

## Author

**Hitesh Sonawane**

DevOps | Cloud Computing | AWS | Docker | Monitoring
