# 스몰토크 투데이 (SMALLTALK TODAY)

무슨 말을 꺼낼지 막막할 때, 뉴스에서 찾은 가볍게 꺼낼 한마디.

## 내 컴퓨터에서 실행하기

```bash
npm install
npm run dev
```

## 폴더 구조

| 위치 | 하는 일 |
|---|---|
| `src/data/` | 뉴스 예시 데이터와 데이터 모양(타입) |
| `src/lib/` | 데이터 불러오기, 저장(북마크), 화면 크기 구분 |
| `src/components/` | 카드, 탭, 팝업 같은 화면 조각 |
| `src/pages/` | 피드 / 저장됨 / 설정 / 404 화면 |
| `.github/workflows/deploy.yml` | main에 올리면 자동 배포 |

## 배포

`main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드해서 GitHub Pages에 올려요.
