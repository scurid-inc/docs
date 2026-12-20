#### 証明書を追加する { #adding-the-certificate }

=== "STM32"
    STM32 では、[Mbed TLS](https://github.com/Mbed-TLS/mbedtls) とその API を使用します。

    証明書は Scurid が発行します。info@scurid.com までお問い合わせください。
    証明書の内容を `examples/p-nucleo-wb55/Drivers/TLS/certificate.h` に追加します。
    STM32 で証明書を使用するには、ファイルを次のような形式に整える必要があります。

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

    証明書をこの形式に編集する、簡単な Python スクリプトを次に示します。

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

    近日公開予定です。

#### 実際のコード { #actual-code }


=== "STM32"
    STM32 で TLS 接続を確立するには、2～3 分ほどかかります。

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

    ローカルで実行している場合は、Wireshark で何が起きているかを確認できます。
    フローグラフは次のようになります。 ![flow_graph](../img/tls_flow_graph.png)

=== "AMD64"
    近日公開予定です。
