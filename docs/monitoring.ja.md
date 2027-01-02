Scurid サーバーは、`/metrics` エンドポイントで [Prometheus](https://prometheus.io/) 形式のメトリクスを公開します。メトリクスは、Prometheus サーバーが一定の間隔で収集します。サーバーは、`config.yaml` ファイルを使ってポートとアドレスを設定します。 
これらのメトリクスは、[Grafana](https://grafana.com/) などのツールで簡単に可視化できます。

デフォルトでは、ポートとアドレスは `config.yaml` ファイルで次のように設定されています。これが、Scurid サーバーがメトリクスを公開するデフォルトの設定です。

```yaml
Monitoring:
    Port: 8081 #default
    Address: localhost #default
```

Scurid Server をすでにインストールし、デフォルト設定で実行している場合は、`http://localhost:8081/metrics` でメトリクスにアクセスできます。それ以外の場合は、`config.yaml` ファイルでポートとアドレスを変更し、サーバーを再起動してください。

## サーバーメトリクスにアクセスする { #accessing-server-metrics }
Prometheus サーバーはお客様のインフラストラクチャ内に別途デプロイされ、Scurid サーバーが公開するメトリクスをスクレイプします。

まだ実行していない場合は、Docker イメージを使ってサーバーをローカルで起動できます。

### Prometheus サーバーを起動する { #starting-prometheus-server }
Prometheus サーバーは Docker イメージを使って起動できます。次の例は、設定ファイルを指定して Docker イメージで Prometheus サーバーを起動する方法を示しています。

#### Prometheus 設定ファイル { #prometheus-configuration-file }
```yaml
global:
  scrape_interval:     15s # Set the scrape interval to every 15 seconds. Default is every 1 minute.
  evaluation_interval: 15s # Evaluate rules every 15 seconds. The default is every 1 minute.

scrape_configs:
  - job_name: 'scurid_server'
    static_configs:
      - targets: ['host.docker.internal:8081']

```

#### Docker を使って Prometheus サーバーを起動する { #using-docker-to-start-the-prometheus-server }


```shell 

# Use an official Prometheus image as base image
FROM prom/prometheus

# Copy the Prometheus configuration file into the Docker image
COPY prometheus.yaml /etc/prometheus/

# Set the command to start Prometheus with this configuration file
CMD [ "--config.file=/etc/prometheus/prometheus.yaml" ]

```




### Grafana でメトリクスを可視化する { #visualizing-metrics-with-grafana }
次に、Grafana ダッシュボードを立ち上げましょう。Grafana は、Prometheus サーバーが収集したメトリクスを可視化するためのツールです。

### Grafana を起動またはインストールする { #starting-or-installing-grafana }
Grafana を初めてインストールする場合は、[Grafana のダウンロードページ](https://grafana.com/grafana/download)にアクセスし、手順に従ってお使いのシステムに Grafana をインストールしてください。

### Grafana でデータソースを設定する { #configure-data-source-in-grafana }
Grafana が起動したら、Prometheus サーバーをデータソースとして設定できます。

1. ブラウザーで Grafana を開き、ログインします。
2. 左サイドバーの `Connections` アイコンをクリックし、`Data Sources` を選択します。
3. `Add data source` をクリックし、一覧から `Prometheus` を選択します。
4. `URL` フィールドに Prometheus サーバーの URL を入力します。Prometheus サーバーをローカルで実行している場合は、`http://localhost:9090` を使用できます。
5. `Save & Test` をクリックして、データソースを保存します。
6. データソースが正しく設定されていれば、成功メッセージが表示されます。
7. 左サイドバーの `Dashboards` アイコン、New の順にクリックし、`Import` を選択します。
8. `Import Dashboard` ページで、下のセクション `Pre-configured Dashboard JSON` の内容をコピーし、`Import via panel json` フィールドに貼り付けます。 
9. `Load` をクリックし、Prometheus データソースを選択してから `Import` をクリックして、ダッシュボードをインポートします。
10. メトリクスを表示するダッシュボードが表示されます ![収集されたメトリクス](img/v23-0-2/grafana-dashboard.png).



### 設定済みダッシュボード JSON { #pre-configured-dashboard-json }

Scurid Server 監視用の設定済みダッシュボードです。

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
