Scurid 서버는 `/metrics` 엔드포인트에서 [Prometheus](https://prometheus.io/) 형식으로 메트릭을 제공합니다. Prometheus 서버가 일정한 간격으로 메트릭을 수집합니다. 서버는 `config.yaml` 파일로 포트와 주소를 구성합니다. 
이 메트릭은 [Grafana](https://grafana.com/)와 같은 도구로 쉽게 시각화할 수 있습니다.

기본적으로 포트와 주소는 `config.yaml` 파일에 다음과 같이 설정되어 있습니다. 이것이 메트릭이 제공되는 Scurid 서버의 기본 구성입니다.

```yaml
Monitoring:
    Port: 8081 #default
    Address: localhost #default
```

Scurid Server를 이미 설치하여 기본 구성으로 실행 중이라면 `http://localhost:8081/metrics`에서 메트릭에 액세스할 수 있습니다. 그렇지 않은 경우 `config.yaml` 파일에서 포트와 주소를 변경한 후 서버를 다시 시작하면 됩니다.

## 서버 메트릭에 액세스 { #accessing-server-metrics }
Prometheus 서버는 인프라 내에 별도로 배포되며, Scurid 서버가 제공하는 메트릭을 스크레이핑합니다.

아직 실행 중인 Prometheus 서버가 없다면 Docker 이미지를 사용하여 로컬에서 서버를 시작할 수 있습니다.

### Prometheus 서버 시작 { #starting-prometheus-server }
Prometheus 서버는 Docker 이미지로 시작할 수 있습니다. 다음 예제는 구성 파일과 함께 Docker 이미지로 Prometheus 서버를 시작하는 방법을 보여 줍니다.

#### Prometheus 구성 파일 { #prometheus-configuration-file }
```yaml
global:
  scrape_interval:     15s # Set the scrape interval to every 15 seconds. Default is every 1 minute.
  evaluation_interval: 15s # Evaluate rules every 15 seconds. The default is every 1 minute.

scrape_configs:
  - job_name: 'scurid_server'
    static_configs:
      - targets: ['host.docker.internal:8081']

```

#### Docker로 Prometheus 서버 시작 { #using-docker-to-start-the-prometheus-server }


```shell 

# Use an official Prometheus image as base image
FROM prom/prometheus

# Copy the Prometheus configuration file into the Docker image
COPY prometheus.yaml /etc/prometheus/

# Set the command to start Prometheus with this configuration file
CMD [ "--config.file=/etc/prometheus/prometheus.yaml" ]

```




### Grafana로 메트릭 시각화 { #visualizing-metrics-with-grafana }
다음으로 Grafana 대시보드를 준비합니다. Grafana는 Prometheus 서버가 수집한 메트릭을 시각화하는 데 사용할 수 있는 시각화 도구입니다.

### Grafana 시작 또는 설치 { #starting-or-installing-grafana }
Grafana를 처음 설치하는 경우 [Grafana 다운로드 페이지](https://grafana.com/grafana/download)를 방문하여 안내에 따라 시스템에 Grafana를 설치하세요.

### Grafana에서 데이터 소스 구성 { #configure-data-source-in-grafana }
Grafana가 실행되면 Prometheus 서버를 데이터 소스로 구성할 수 있습니다.

1. 브라우저에서 Grafana를 열고 로그인합니다.
2. 왼쪽 사이드바에서 `Connections` 아이콘을 클릭하고 `Data Sources`를 선택합니다.
3. `Add data source`를 클릭하고 목록에서 `Prometheus`를 선택합니다.
4. `URL` 필드에 Prometheus 서버의 URL을 입력합니다. Prometheus 서버를 로컬에서 실행 중이라면 `http://localhost:9090`을 사용할 수 있습니다.
5. `Save & Test`를 클릭하여 데이터 소스를 저장합니다.
6. 데이터 소스가 올바르게 구성되었다면 성공 메시지가 표시됩니다.
7. 왼쪽 사이드바에서 `Dashboards` 아이콘을 클릭하고 New를 클릭한 다음 `Import`를 선택합니다.
8. `Import Dashboard` 페이지에서 아래 `Pre-configured Dashboard JSON` 섹션의 내용을 복사하여 `Import via panel json` 필드에 붙여 넣습니다. 
9. `Load`를 클릭하고 Prometheus 데이터 소스를 선택한 다음 `Import`를 클릭하여 대시보드를 가져옵니다.
10. 메트릭이 표시된 대시보드를 확인할 수 있습니다 ![수집된 메트릭](img/v23-0-2/grafana-dashboard.png).



### 사전 구성된 대시보드 JSON { #pre-configured-dashboard-json }

Scurid Server 모니터링을 위한 사전 구성된 대시보드를 제공합니다.

```json
{
  "__inputs": [
    {
      "name": "DS_SCURID_SERVER MONITORING",
      "label": "Scurid Server Monitoring",
      "description": "",
      "type": "datasource",
      "pluginId": "prometheus",
      "pluginName": "Prometheus"
    }
  ],
  "__elements": {},
  "__requires": [
    {
      "type": "panel",
      "id": "dashlist",
      "name": "Dashboard list",
      "version": ""
    },
    {
      "type": "grafana",
      "id": "grafana",
      "name": "Grafana",
      "version": "10.0.2"
    },
    {
      "type": "datasource",
      "id": "prometheus",
      "name": "Prometheus",
      "version": "1.0.0"
    },
    {
      "type": "panel",
      "id": "timeseries",
      "name": "Time series",
      "version": ""
    }
  ],
  "annotations": {
    "list": [
      {
        "builtIn": 1,
        "datasource": {
          "type": "grafana",
          "uid": "-- Grafana --"
        },
        "enable": true,
        "hide": true,
        "iconColor": "rgba(0, 211, 255, 1)",
        "name": "Annotations & Alerts",
        "type": "dashboard"
      }
    ]
  },
  "editable": true,
  "fiscalYearStartMonth": 0,
  "graphTooltip": 0,
  "id": null,
  "links": [],
  "liveNow": true,
  "panels": [
    {
      "datasource": {
        "type": "prometheus",
        "uid": "${DS_SCURID_SERVER MONITORING}"
      },
      "description": "grpc_server_started_total is a counter metric provided by the grpc_prometheus Go package that gets incremented every time a gRPC server RPC operation is started. This can be useful to track the total number of RPC calls made to your server, or the rate at which RPC calls are being made.",
      "fieldConfig": {
        "defaults": {
          "color": {
            "mode": "palette-classic"
          },
          "custom": {
            "axisCenteredZero": false,
            "axisColorMode": "text",
            "axisLabel": "",
            "axisPlacement": "auto",
            "barAlignment": 0,
            "drawStyle": "line",
            "fillOpacity": 0,
            "gradientMode": "none",
            "hideFrom": {
              "legend": false,
              "tooltip": false,
              "viz": false
            },
            "lineInterpolation": "linear",
            "lineWidth": 1,
            "pointSize": 5,
            "scaleDistribution": {
              "type": "linear"
            },
            "showPoints": "auto",
            "spanNulls": false,
            "stacking": {
              "group": "A",
              "mode": "none"
            },
            "thresholdsStyle": {
              "mode": "off"
            }
          },
          "mappings": [],
          "thresholds": {
            "mode": "absolute",
            "steps": [
              {
                "color": "green",
                "value": null
              },
              {
                "color": "red",
                "value": 80
              }
            ]
          }
        },
        "overrides": []
      },
      "gridPos": {
        "h": 8,
        "w": 12,
        "x": 0,
        "y": 0
      },
      "id": 123128,
      "options": {
        "legend": {
          "calcs": [],
          "displayMode": "list",
          "placement": "bottom",
          "showLegend": true
        },
        "tooltip": {
          "mode": "single",
          "sort": "none"
        }
      },
      "targets": [
        {
          "datasource": {
            "type": "prometheus",
            "uid": "${DS_SCURID_SERVER MONITORING}"
          },
          "editorMode": "code",
          "expr": "rate(grpc_server_started_total{job=\"scurid_server\"}[5m])",
          "instant": false,
          "range": true,
          "refId": "A"
        }
      ],
      "title": "Scurid Server - gRPC Calls made",
      "type": "timeseries"
    },
    {
      "datasource": {
        "type": "prometheus",
        "uid": "${DS_SCURID_SERVER MONITORING}"
      },
      "description": "This query will calculate the increase in the grpc_server_handled_total metric over the last 5 minutes, grouped by method and service. It'll give you a rough idea of the QPS (queries per second) for each gRPC method.",
      "fieldConfig": {
        "defaults": {
          "color": {
            "mode": "palette-classic"
          },
          "custom": {
            "axisCenteredZero": false,
            "axisColorMode": "series",
            "axisGridShow": false,
            "axisLabel": "",
            "axisPlacement": "auto",
            "barAlignment": 0,
            "drawStyle": "line",
            "fillOpacity": 0,
            "gradientMode": "none",
            "hideFrom": {
              "legend": false,
              "tooltip": false,
              "viz": false
            },
            "lineInterpolation": "smooth",
            "lineWidth": 1,
            "pointSize": 5,
            "scaleDistribution": {
              "type": "linear"
            },
            "showPoints": "auto",
            "spanNulls": false,
            "stacking": {
              "group": "A",
              "mode": "none"
            },
            "thresholdsStyle": {
              "mode": "off"
            }
          },
          "mappings": [],
          "thresholds": {
            "mode": "absolute",
            "steps": [
              {
                "color": "green",
                "value": null
              },
              {
                "color": "red",
                "value": 80
              }
            ]
          }
        },
        "overrides": []
      },
      "gridPos": {
        "h": 7,
        "w": 12,
        "x": 12,
        "y": 0
      },
      "id": 123124,
      "options": {
        "legend": {
          "calcs": [],
          "displayMode": "list",
          "placement": "bottom",
          "showLegend": true
        },
        "tooltip": {
          "mode": "single",
          "sort": "none"
        }
      },
      "targets": [
        {
          "datasource": {
            "type": "prometheus",
            "uid": "${DS_SCURID_SERVER MONITORING}"
          },
          "editorMode": "code",
          "expr": "sum by (grpc_method, grpc_service) (increase(grpc_server_handled_total[5m]))",
          "instant": false,
          "range": true,
          "refId": "A"
        }
      ],
      "title": "Scurid-Api-Calls",
      "type": "timeseries"
    },
    {
      "datasource": {
        "type": "prometheus",
        "uid": "${DS_SCURID_SERVER MONITORING}"
      },
      "description": "This is a counter metric that gets incremented every time a gRPC server receives a message.The counter itself only increases over time, but by taking the rate over a time window, you can see how many messages are received per unit of time.",
      "fieldConfig": {
        "defaults": {
          "color": {
            "mode": "palette-classic"
          },
          "custom": {
            "axisCenteredZero": false,
            "axisColorMode": "text",
            "axisLabel": "",
            "axisPlacement": "auto",
            "barAlignment": 0,
            "drawStyle": "line",
            "fillOpacity": 0,
            "gradientMode": "none",
            "hideFrom": {
              "legend": false,
              "tooltip": false,
              "viz": false
            },
            "lineInterpolation": "linear",
            "lineWidth": 1,
            "pointSize": 5,
            "scaleDistribution": {
              "type": "linear"
            },
            "showPoints": "auto",
            "spanNulls": false,
            "stacking": {
              "group": "A",
              "mode": "none"
            },
            "thresholdsStyle": {
              "mode": "off"
            }
          },
          "mappings": [],
          "thresholds": {
            "mode": "absolute",
            "steps": [
              {
                "color": "green",
                "value": null
              },
              {
                "color": "red",
                "value": 80
              }
            ]
          }
        },
        "overrides": []
      },
      "gridPos": {
        "h": 8,
        "w": 12,
        "x": 12,
        "y": 7
      },
      "id": 123126,
      "options": {
        "legend": {
          "calcs": [],
          "displayMode": "list",
          "placement": "bottom",
          "showLegend": true
        },
        "tooltip": {
          "mode": "single",
          "sort": "none"
        }
      },
      "targets": [
        {
          "datasource": {
            "type": "prometheus",
            "uid": "${DS_SCURID_SERVER MONITORING}"
          },
          "editorMode": "code",
          "expr": "rate(grpc_server_msg_received_total{job=\"scurid_server\"}[5m])",
          "instant": false,
          "range": true,
          "refId": "A"
        }
      ],
      "title": "Scurid Server - gRPC Message Ingress",
      "type": "timeseries"
    },
    {
      "datasource": {
        "type": "prometheus",
        "uid": "${DS_SCURID_SERVER MONITORING}"
      },
      "description": "is a counter metric that gets incremented every time a gRPC server sends a message. Just like grpc_server_msg_received_total, this metric is also provided by the grpc_prometheus Go package.\n\nThis metric can be useful for visualizing the rate at which your gRPC server is sending messages.",
      "fieldConfig": {
        "defaults": {
          "color": {
            "mode": "palette-classic"
          },
          "custom": {
            "axisCenteredZero": false,
            "axisColorMode": "text",
            "axisLabel": "",
            "axisPlacement": "auto",
            "barAlignment": 0,
            "drawStyle": "line",
            "fillOpacity": 0,
            "gradientMode": "none",
            "hideFrom": {
              "legend": false,
              "tooltip": false,
              "viz": false
            },
            "lineInterpolation": "smooth",
            "lineWidth": 1,
            "pointSize": 5,
            "scaleDistribution": {
              "type": "linear"
            },
            "showPoints": "auto",
            "spanNulls": false,
            "stacking": {
              "group": "A",
              "mode": "none"
            },
            "thresholdsStyle": {
              "mode": "off"
            }
          },
          "mappings": [],
          "thresholds": {
            "mode": "absolute",
            "steps": [
              {
                "color": "green",
                "value": null
              },
              {
                "color": "red",
                "value": 80
              }
            ]
          }
        },
        "overrides": []
      },
      "gridPos": {
        "h": 8,
        "w": 12,
        "x": 0,
        "y": 8
      },
      "id": 123127,
      "options": {
        "legend": {
          "calcs": [],
          "displayMode": "list",
          "placement": "bottom",
          "showLegend": true
        },
        "tooltip": {
          "mode": "single",
          "sort": "none"
        }
      },
      "targets": [
        {
          "datasource": {
            "type": "prometheus",
            "uid": "${DS_SCURID_SERVER MONITORING}"
          },
          "editorMode": "code",
          "expr": "rate(grpc_server_msg_sent_total{job=\"scurid_server\"}[5m])",
          "instant": false,
          "range": true,
          "refId": "A"
        }
      ],
      "title": "Scurid Server - grpc Message Egress",
      "type": "timeseries"
    },
    {
      "datasource": {
        "type": "prometheus",
        "uid": "${DS_SCURID_SERVER MONITORING}"
      },
      "description": "\nThe go_memstats_alloc_bytes metric provided by the Go runtime reports the number of bytes currently allocated in heap memory. This metric can help you monitor your application's memory usage, which is often useful for detecting memory leaks or other memory-related performance issues.",
      "fieldConfig": {
        "defaults": {
          "color": {
            "mode": "palette-classic"
          },
          "custom": {
            "axisCenteredZero": false,
            "axisColorMode": "text",
            "axisLabel": "",
            "axisPlacement": "auto",
            "barAlignment": 0,
            "drawStyle": "line",
            "fillOpacity": 0,
            "gradientMode": "none",
            "hideFrom": {
              "legend": false,
              "tooltip": false,
              "viz": false
            },
            "lineInterpolation": "linear",
            "lineWidth": 1,
            "pointSize": 5,
            "scaleDistribution": {
              "type": "linear"
            },
            "showPoints": "auto",
            "spanNulls": false,
            "stacking": {
              "group": "A",
              "mode": "none"
            },
            "thresholdsStyle": {
              "mode": "off"
            }
          },
          "mappings": [],
          "thresholds": {
            "mode": "absolute",
            "steps": [
              {
                "color": "green",
                "value": null
              },
              {
                "color": "red",
                "value": 80
              }
            ]
          }
        },
        "overrides": []
      },
      "gridPos": {
        "h": 8,
        "w": 12,
        "x": 0,
        "y": 16
      },
      "id": 123125,
      "options": {
        "legend": {
          "calcs": [],
          "displayMode": "list",
          "placement": "bottom",
          "showLegend": true
        },
        "tooltip": {
          "mode": "single",
          "sort": "none"
        }
      },
      "targets": [
        {
          "datasource": {
            "type": "prometheus",
            "uid": "${DS_SCURID_SERVER MONITORING}"
          },
          "editorMode": "code",
          "expr": "go_memstats_alloc_bytes{job=\"scurid_server\"}",
          "instant": false,
          "range": true,
          "refId": "A"
        }
      ],
      "title": "Scurid Server - Go Memory allocation",
      "type": "timeseries"
    },
    {
      "datasource": {
        "type": "prometheus",
        "uid": "${DS_SCURID_SERVER MONITORING}"
      },
      "gridPos": {
        "h": 15,
        "w": 12,
        "x": 0,
        "y": 24
      },
      "id": 3,
      "links": [],
      "options": {
        "folderId": 0,
        "includeVars": false,
        "keepTime": false,
        "maxItems": 30,
        "query": "",
        "showHeadings": true,
        "showRecentlyViewed": true,
        "showSearch": false,
        "showStarred": true,
        "tags": []
      },
      "pluginVersion": "10.0.2",
      "tags": [],
      "targets": [
        {
          "datasource": {
            "type": "prometheus",
            "uid": "${DS_SCURID_SERVER MONITORING}"
          },
          "refId": "A"
        }
      ],
      "title": "Dashboards",
      "type": "dashlist"
    }
  ],
  "refresh": "",
  "schemaVersion": 38,
  "style": "dark",
  "tags": [],
  "templating": {
    "list": []
  },
  "time": {
    "from": "now-6h",
    "to": "now"
  },
  "timepicker": {
    "hidden": true,
    "refresh_intervals": [
      "5s",
      "10s",
      "30s",
      "1m",
      "5m",
      "15m",
      "30m",
      "1h",
      "2h",
      "1d"
    ],
    "time_options": [
      "5m",
      "15m",
      "1h",
      "6h",
      "12h",
      "24h",
      "2d",
      "7d",
      "30d"
    ],
    "type": "timepicker"
  },
  "timezone": "browser",
  "title": "Scurid Server Monitor",
  "uid": "d1a1a8d9-3574-4f32-9504-c87084a1a343",
  "version": 12,
  "weekStart": ""
}
```
