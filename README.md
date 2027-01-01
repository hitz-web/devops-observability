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
