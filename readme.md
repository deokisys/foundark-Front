# Foundark(각스더)

`로스트아크 관련 개인이 제작한 사이트입니다.`

- 하브렐계산기
  - `아브렐슈드(하드)레이드의 6관문에서 사용할 수 있는 계산기`
  - 레이드의 특정 기믹에 대해 연습 및 확인을 할 수 있습니다.
- 엘라생성기
  - `엘라어를 번역하는 서비스`
  - 라제니스가 사용하는 고대 언어 `엘라어`를 번역할 수 있습니다.
- 각스더
  - `게임 lostark의 원하는 각인에 맞게 최적의 악세사리를 찾아주는 서비스`
  - 원하는 악세사리의 각인을 맞추기위해 악세마다 각인과 특성을 계산하는 번거로움을 줄이기위해
- [GitHub Pages 배포 주소](https://deokisys.github.io/foundark-Front/)
- 현재 정적 웹 메뉴: 파메계산기, 엘라어 생성기, 초월 도구. 기존 각인/경매장 조회 코드는 보관하고 있으며 서버 API는 Pages에서 제공하지 않는다.
---


## 화면 구성

- 하브렐 계산기
  - ![하브렐계산기](https://user-images.githubusercontent.com/24247768/208651499-e143b1e6-8aa9-4728-8696-b0eca01c2228.png)

- 엘라 생성기
  - 한글을 입력하면 엘라어로 변환해줍니다.
![엘라어변환](https://user-images.githubusercontent.com/24247768/208651567-e45dc43a-f43a-4a5e-9fd3-6ca6f0b4a784.png)
  - 엘라어 타자가 존재하여 직접 클릭하여 엘라어->한글로 변환이 가능합니다.
![엘라어변환2](https://user-images.githubusercontent.com/24247768/208651788-2157c022-ffcc-4e2d-a6b4-064afdb9e810.png)

- 각인 검색
![각인검색기](https://user-images.githubusercontent.com/24247768/208651863-cd3d35c2-ed8d-4561-9448-9fa6325fb64f.png)


## 설치

### 설치 및 빌드 (Node.js 22)

```sh
npm ci --ignore-scripts
npm run dev
npm run build
```

## GitHub Pages 배포

- Settings → Pages → Build and deployment → Source에서 GitHub Actions를 선택한다.
- master에 PR을 병합하면 dist 폴더를 Pages에 배포한다.
- Hash Router를 사용하여 /foundark-Front/#/ella 등의 주소에서 새로고침할 수 있다.
- 개인 서버로 배포하던 rsync와 서버용 환경변수는 Pages 배포에서 사용하지 않는다.
