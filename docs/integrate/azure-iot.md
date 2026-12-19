# Microsoft Azure IoT

Have Scurid issue device certificates that Azure Device Provisioning Service trusts.

## How it works

Azure Device Provisioning Service (DPS) can enroll devices that present an X.509 certificate signed by a CA certificate you registered in DPS. With this integration, the Scurid Server signs a certificate for each device with that CA, and the Edge Agent stores it on the device.

1. An administrator uploads the CA certificate and its private key to the Scurid Server. This must be the same CA certificate that is registered in Azure DPS.
2. For each agent, you enter the certificate subject (common name, organization and so on) and enable Azure.
3. The Edge Agent creates a 4096-bit RSA key pair on the device and a certificate signing request (CSR) with that subject. The private key does not leave the device.
4. The agent sends the CSR to the Scurid Server. The server signs it with the uploaded CA and returns the device certificate.
5. The agent saves the private key, the CSR and the certificate on the device.

Device certificates are valid for one year from the time they are signed. When the certificate on the device is no longer valid, the agent creates a new key pair and CSR and requests a new certificate.

## Before you begin

- An Azure IoT Hub Device Provisioning Service instance.
- A CA certificate that is registered and verified in DPS, and its private key. Both files must be PEM encoded.
- A Scurid administrator account. Only administrators can save integration settings.
- An [approved agent](../devices/approve-devices.md).

The private key can be in any of these PEM formats:

| PEM header | Key type |
|---|---|
| `-----BEGIN RSA PRIVATE KEY-----` | RSA (PKCS #1) |
| `-----BEGIN PRIVATE KEY-----` | RSA or ECDSA (PKCS #8) |
| `-----BEGIN EC PRIVATE KEY-----` | ECDSA (SEC 1) |

!!! warning
    The private key you upload can sign certificates that Azure DPS accepts. Use a CA that is dedicated to device certificates, not your organization's root CA.

## Upload the CA certificate and key

1. In the Scurid App, go to **Settings > Integrations**.
2. On the **Microsoft Azure** card, click **Configure**.
3. Under **Azure certificate**, click **Upload CA Certificate** and select the CA certificate file.
4. Under **Private Key**, click **Upload Private Key** and select the private key file.

The file picker accepts `.pem`, `.cer`, `.crt` and `.key` files. Each file is saved as soon as you select it. There is no separate save step.

To replace a file, click the edit icon next to it. To remove it, click the delete icon.

## Enable Azure for an agent

!!! note "Draft"
    This section is being written.

## Verify

On the device, open the `azuredevicecerts` folder in the agent's store directory (`-store`, `./store` by default). It contains:

| File | Contents |
|---|---|
| `privatekey.pem` | The device's private key |
| `csr.pem` | The certificate signing request |
| `cert.pem` | The device certificate signed by your CA |

Check that the certificate was issued by your CA:

```shell
openssl x509 -in store/azuredevicecerts/cert.pem -noout -subject -issuer -dates
```

The issuer is the subject of the CA certificate you uploaded. Your Azure IoT device client can now use `cert.pem` and `privatekey.pem` to provision the device through DPS.
