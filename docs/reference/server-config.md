# Server configuration file

Reference for the server's `config.yaml`.

The Scurid Server reads this file once, at startup. It has two sections: `ServerCert` describes the TLS certificate the server requests for itself, and `Monitoring` sets where metrics are served.

The server looks for the file at `config/config.yaml`, relative to its working directory. To use another path, start the server with the `-serverconfig` flag:

```shell
./<binary name> -serverconfig /etc/scurid/config.yaml
```

The server does not start if the file is missing or a required field is empty. Restart the server after you change the file.

All other server settings are [command-line flags](../server/flags.md) or are set in the Scurid App.

## ServerCert

At startup the server creates a private key and requests a TLS certificate from the Scurid SSI service, using the values in this section. The same certificate secures every TLS listener of the server: gRPC and MQTT on port 443, MQTT on 8883, the TCP endpoint on 8888 and the optional RTSPS listener. See [Ports](ports.md).

| Field | Required | Description |
|---|---|---|
| `CommonName` | Yes | Common name of the certificate. Use the DNS name of the server, for example `scurid.example.com`. |
| `Country` | Yes | Two-letter country code, for example `DK`. |
| `Province` | Yes | State or province. |
| `Locality` | Yes | City. |
| `Organization` | Yes | Name of your organization. |
| `OrganizationalUnit` | Yes | Team or department. |
| `EmailAddress` | Yes | Contact email address. |
| `LifetimeDays` | Yes | Number of days the certificate is valid. Use a value from 30 days to 10 years. |
| `SubjectAlternativeNames` | Yes | List of DNS names the certificate is valid for. Include every host name that agents, the App and other clients use to reach the server. Wildcards such as `*.example.com` are allowed. Do not put IP addresses here. |
| `IPAddresses` | No | List of IPv4 or IPv6 addresses the certificate is valid for. Set this when clients connect to the server by IP address. |
| `CertStorageDirectory` | Yes | Directory where the server stores the certificate (`server-ca-cert.pem`) and its private key (`server-key.pem`). Created if it does not exist. |

Clients verify the server certificate against the host name or IP address they connect to. An agent started with `-spaaddr scurid.example.com:443` connects only if `scurid.example.com` is in `SubjectAlternativeNames`. An agent started with `-spaaddr 10.10.0.3:443` connects only if `10.10.0.3` is in `IPAddresses`.

**Renewal**

- The server keeps the certificate in `CertStorageDirectory` and reuses it after a restart while it is valid.
- The server checks the certificate every 6 hours and requests a new one when fewer than 7 days of validity are left. Listeners pick up the new certificate without a restart.
- If you add or change `IPAddresses`, the server requests a new certificate at the next start.
- A change to any other field applies when the certificate is next renewed. To apply it now, stop the server, delete `server-ca-cert.pem` and `server-key.pem` from `CertStorageDirectory`, and start the server again.

To see which names and addresses the current certificate covers:

```shell
openssl x509 -in certs/server-ca-cert.pem -noout -ext subjectAltName
```

## Monitoring

When the `-monitor` flag is `true` (the default), the server serves Prometheus metrics over HTTP at `/metrics` on this address. See [Server metrics](../monitoring.md).

| Field | Required | Description |
|---|---|---|
| `Port` | Yes | Port of the metrics endpoint. The example uses `8081`. |
| `Address` | Yes | Address the metrics endpoint listens on. With `localhost`, metrics are reachable only from the server host. |

The metrics endpoint has no authentication and no TLS. If Prometheus runs on another host, set `Address` to an address on a private network and restrict access with your firewall.

## Example

```yaml
ServerCert:
  CommonName: scurid.example.com
  Country: DK
  Province: Copenhagen
  Locality: Copenhagen
  Organization: Example ApS
  OrganizationalUnit: Operations
  EmailAddress: admin@example.com
  LifetimeDays: 90
  SubjectAlternativeNames:
    - "scurid.example.com"
  # Optional: IP addresses that clients use to reach the server.
  # IPAddresses:
  #   - "10.10.0.3"
  CertStorageDirectory: certs
Monitoring:
  Port: 8081
  Address: localhost
```
