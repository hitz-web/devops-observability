
const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

// Collect default Node.js metrics
client.collectDefaultMetrics();

// Custom HTTP request counter
const httpRequestsTotal = new client.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests",
    labelNames: ["method", "status_code"]
});

// HTTP request duration histogram
const httpRequestDuration = new client.Histogram({
    name: "http_request_duration_seconds",
    help: "HTTP request duration in seconds",
    labelNames: ["method", "route"],
    buckets: [0.1, 0.5, 1, 2, 5]
});

// Middleware for monitoring requests
app.use((req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        httpRequestsTotal.inc({
            method: req.method,
            status_code: String(res.statusCode)
        });

        httpRequestDuration.observe(
            {
                method: req.method,
                route: req.route?.path || req.path
            },
            (Date.now() - start) / 1000
        );
    });

    next();
});

// Homepage
app.get("/", (req, res) => {
    res.send("DevOps Observability Application is Running!");
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "devops-observability"
    });
});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
    try {
        res.set("Content-Type", client.register.contentType);
        res.end(await client.register.metrics());
    } catch (error) {
        res.status(500).send("Error collecting metrics");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
