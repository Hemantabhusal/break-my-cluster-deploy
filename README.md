# Break My Cluster — Deployment Config

GitOps configuration repository watched by Argo CD for [Break My Cluster](https://github.com/Hemantabhusal/break-my-cluster).

## Layout

- `portal/base/`: shared portal Deployment, Service and NetworkPolicy
- `portal/overlays/fragile/`: single replica, no probes, no autoscaling (`portal-fragile`)
- `portal/overlays/resilient/`: readiness/liveness probes and HPA 5–10 (`portal-resilient`)
- `game/`: game server Deployment, Service, Ingress and least-privilege RBAC (`game`)
- `loadgen/`: k6 load generator Deployments (scaled from 0 by game server) and steady background traffic (`game`)
- `platform/monitoring/`: Prometheus, kube-state-metrics, Grafana and dashboards as code (`monitoring`)
- `argocd/`: Argo CD Application manifests (App-of-Apps)
