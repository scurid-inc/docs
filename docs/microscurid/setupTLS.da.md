#### Tilføj certifikatet { #adding-the-certificate }

=== "STM32"
    STM32 bruger [Mbed TLS](https://github.com/Mbed-TLS/mbedtls) og dets API'er.

    Certifikater udstedes af Scurid. Kontakt os på info@scurid.com.
    Tilføj certifikatets indhold til `examples/p-nucleo-wb55/Drivers/TLS/certificate.h`.
    For at bruge certifikatet i STM32 skal filen formateres, så den ligner nedenstående:

    ```c
    const char	self_signed_certificate[] =	\
    "-----BEGIN CERTIFICATE----- \r\n" \
    "MIIFPjCCAyagAwIBAgITc1wgneP76oa7kdwzfcsbFbziPjANBgkqhkiG9w0BAQsF \r\n" \
    "ADBkMQswCQYDVQQGEwJqcDEOMAwGA1UECBMFdG9reW8xDjAMBgNVBAcTBXRva3lv \r\n" \
    "MQ8wDQYDVQQKEwZzY3VyaWQxDzANBgNVBAsTBnNjdXJpZDETMBEGA1UEAxMKc2N1 \r\n" \
    "cmlkLmNvbTAeFw0yMjExMDExNzAwMzZaFw0yMjExMTMwNjQ3MTVaMGsxCzAJBgNV \r\n" \
    ...
    "8GshMG8AT85A56s/HVhd+/KW5IWCbz3KpyoG/Z5YBtKzxVEPI1bjZdmVHwlUDJVW \r\n" \
    "YxY= \r\n" \
    "-----END CERTIFICATE----- \r\n";
    ```

    Her er et simpelt Python-script, der omformaterer certifikatet til dette format:

    ```python
    file1 = open('ca.crt', 'r')
    Lines = file1.readlines()
    n = len(Lines)
    print(n)
    
    with open('ca-edited.crt', 'w') as f:
        for i, line in enumerate(Lines):
            if i == n - 1:
                f.write('"' + line.strip() + ' \\r\\n' + '"' + ";\n")
                break
            f.write('"' + line.strip() + ' \\r\\n' + '"' + " \\" + "\n")
    ```

=== "AMD64"

    Kommer snart.

#### Selve koden { #actual-code }


=== "STM32"
    Det tager cirka 2-3 minutter at etablere TLS-forbindelsen på STM32.

    ```c
    wiz_tls_context tlsContext;

	ret = wiz_tls_init(&tlsContext,&server_fd); // should return 1

	ret = wiz_tls_connect(&tlsContext, BACKEND_PORT, gServer_IP); // should return 0

    while (create_identity(task_interface->hrng, &did) == -1)
    {
        printf("Error generating did, trying again in 100ms...\r\n");
        HAL_Delay(100);
    }

    printf("\ndid:%s:%s\r\n\n", did.method, did.identifier);

    data_len = create_data_buffer(&did, g_send_buf, timestamp);

    /*  Write data to the SSL channel  */
    ret = wiz_tls_write(&tlsContext, g_send_buf, data_len);
    ```

    Hvis du kører lokalt, kan du følge med i Wireshark og se, hvad der sker.
    Flowdiagrammet bør ligne dette: ![flow_graph](../img/tls_flow_graph.png)

=== "AMD64"
    Kommer snart.