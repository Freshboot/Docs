---
title: "Metrics"
---

# Metrics

Watch your Freshboot with Prometheus.

## Turn them on

1. Open Settings, then Server.
2. Under Metrics, click "Turn on" and copy the token. It is shown once.

Then `/metrics` answers when you send the token. A wrong or missing token gets 401. While metrics are off, the path answers 404.

```bash
curl -H "Authorization: Bearer $TOKEN" https://freshboot.example.com/metrics
```

In Prometheus:

```yaml
scrape_configs:
  - job_name: freshboot
    scheme: https
    authorization:
      credentials: the-token
    static_configs:
      - targets: ["freshboot.example.com"]
```

## What is there

| Metric                                                            | What                            |
| ----------------------------------------------------------------- | ------------------------------- |
| `freshboot_info`                                                  | Version of the server           |
| `freshboot_machines`                                              | Machines by state and system    |
| `freshboot_machine_start_seconds`                                 | How long machines took to start |
| `freshboot_machine_failures_total`                                | Machines that failed            |
| `freshboot_host_up`                                               | 1 when a host is connected      |
| `freshboot_host_memory_bytes`, `freshboot_host_memory_free_bytes` | Memory of each host             |
| `freshboot_host_disk_free_bytes`                                  | Free disk of each host          |

The counters start at zero each time the server starts.
