#### 인증서 추가 { #adding-the-certificate }

=== "STM32"
    STM32는 [Mbed TLS](https://github.com/Mbed-TLS/mbedtls)와 그 API를 사용합니다.

    인증서는 Scurid가 발급합니다. info@scurid.com으로 문의하세요.
    인증서의 내용을 `examples/p-nucleo-wb55/Drivers/TLS/certificate.h`에 추가합니다.
    STM32에서 인증서를 사용하려면 파일을 아래와 같은 형식으로 맞춰야 합니다.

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

    다음은 인증서를 이 형식으로 편집하는 간단한 python 스크립트입니다.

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

    곧 제공될 예정입니다.

#### 실제 코드 { #actual-code }


=== "STM32"
    STM32에서 TLS 연결을 수립하는 데 약 2~3분이 걸립니다.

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

    로컬에서 실행하는 경우 Wireshark로 진행 상황을 확인할 수 있습니다.
    플로 그래프는 다음과 비슷하게 표시됩니다: ![flow_graph](../img/tls_flow_graph.png)

=== "AMD64"
    곧 제공될 예정입니다.