# 태그로 ID 정리 { #organize-identities-with-tags }

태그를 만들어 ID에 할당하면 디바이스를 찾고 그룹화할 수 있습니다.

태그는 `warehouse` 또는 `line3`과 같은 짧은 레이블입니다. 태그는 서버 전체에서 공유되므로, 태그가 만들어지면 어떤 ID에도 할당할 수 있습니다. 하나의 ID에 여러 태그를 지정할 수 있습니다.

## 태그 만들기 { #create-a-tag }

1. **Identities**로 이동하여 아무 ID나 엽니다.
2. 태그 아이콘을 클릭합니다. 툴팁은 **Add tag**입니다.
3. **Create Tag**를 선택합니다.
4. **Create New Tag** 대화 상자에 태그 이름을 입력합니다. 여러 태그를 한 번에 만들려면 쉼표로 구분합니다(예: `warehouse,line3`).
5. **Create tag**를 클릭합니다.

문자와 숫자만 사용하고 이름 안에 공백을 넣지 마세요. 이름에 다른 문자가 포함되어 있으면 대화 상자에 "Only alphanumeric characters and comma are allowed"가 표시됩니다.

태그를 만든다고 해서 태그가 할당되지는 않습니다. 이제 이 ID 또는 다른 ID에 태그를 할당할 수 있습니다.

## ID에 태그 할당 { #assign-a-tag-to-an-identity }

1. **Identities**로 이동하여 ID를 엽니다.
2. 태그 아이콘을 클릭한 다음 **Assign Tags**를 선택합니다.
3. **Assign Tags** 대화 상자의 목록에서 하나 이상의 태그를 선택합니다. ID에 이미 지정된 태그는 미리 선택되어 있습니다.
4. **Assign tags**를 클릭합니다.

할당된 태그는 ID의 **General info** 탭에 있는 **Tags** 행에 나열됩니다. 태그가 없는 ID에는 "0 Tags found"가 표시됩니다.

## 태그로 ID 찾기 { #find-identities-by-tag }

1. **Identities**로 이동합니다.
2. 검색할 상태를 선택합니다: **Approved**, **Pending** 또는 **Rejected**.
3. **Search identities by name or tag**라는 레이블이 붙은 검색 상자에 태그 이름을 입력합니다.

목록에는 해당 태그가 있는 ID와 함께, 이름에 입력한 텍스트가 포함된 ID가 표시됩니다. 태그 이름 전체를 입력하세요. 태그 이름의 일부만 입력하면 일치하지 않습니다.

## 태그 삭제 { #delete-a-tag }

ID에서 태그를 제거하려면 다음과 같이 합니다.

1. **Identities**로 이동하여 ID를 엽니다.
2. **General info** 탭의 **Tags** 행에서 태그를 찾습니다.
3. 태그의 삭제 아이콘을 클릭합니다. 툴팁은 **Delete**입니다.

태그는 이 ID에서만 제거됩니다. 다른 ID에는 그대로 유지되며 **Assign Tags** 대화 상자에서 계속 사용할 수 있습니다.

App은 서버에서 태그를 삭제하지 않습니다.
