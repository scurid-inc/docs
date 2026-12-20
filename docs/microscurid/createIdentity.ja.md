## 概要 { #overview }

MicroScurid を使用すると、MCU 上でアイデンティティを作成できます。

## 前提条件 { #pre-requisites }

MicroScurid-c ライブラリをダウンロードする必要があります。info@scurid.com までお問い合わせください。

## 手順 { #steps }

ヘッダーファイルをインクルードし、アイデンティティを作成します。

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
