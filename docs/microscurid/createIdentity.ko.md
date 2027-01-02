## 개요 { #overview }

Microscurid를 사용하면 MCU에서 ID를 생성할 수 있습니다.

## 사전 요구 사항 { #pre-requisites }

MicroScurid-c 라이브러리를 다운로드해야 합니다. info@scurid.com으로 문의하세요

## 단계 { #steps }

헤더 파일을 포함하고 ID를 생성해야 합니다

=== "STM32"
    ```c
    #include "microscurid.h"

    {
        scurid_did_t did;
        while (create_identity(task_interface->hrng, &did) == -1)
        {
            printf("Error generating did, trying again in 100ms...\r\n");
            HAL_Delay(100);
        }

        printf("\ndid:%s:%s\r\n\n", did.method, did.identifier);
    }
    ```


=== "AMD64"
    ```c
    #include "microscurid.h"

    int main(void) {
        scurid_did_t did;

        create_identity(&did);
        return 0;
    }
    ```
