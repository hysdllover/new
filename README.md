# 진도 달력

토익 · 토스 진도 달력 앱 (예전 claude.ai 아티팩트 대신). iPhone · iPad 홈 화면 앱(PWA)으로 동작하고, GitHub Gist로 두 기기를 동기화합니다.

## 기능
- **달력**: 날마다 LC · RC · 보카 · 토스 · 기타, 하루 끝냄 체크, 시험 D-day · 끝낸 날
- **상세**: 일별 상세 계획(순서 · 시간 · 팁), 날마다 고치기 · 원래대로
- **일본어**: JLPT 진도 달력 (착붙는 일본어 → 한권으로 끝내기 N5), 날마다 할 일 순서 · 끝냄 체크
- **모의고사**: 기록 추가 · 고치기(점수 · 오답 · 시간 · 파트별 정답률 · 분석), 총점 추이
- **설정**: 테마 · 글꼴 · 글자 크기, 동기화 · 주간 백업, Scriptable 위젯, 내보내기 · 가져오기

## 설치 (iPhone · iPad)
1. 저장소 **Settings → Pages → Source: GitHub Actions**
2. `main`에 병합하면 자동 배포 → `https://<사용자>.github.io/<저장소>/`
3. Safari로 열고 **공유 → 홈 화면에 추가**

## 동기화
1. GitHub → Settings → Developer settings → Personal access tokens → **Tokens (classic)** → `gist` 권한만 체크
2. 앱 **설정 → 동기화**에 토큰 입력 (두 기기 모두)
3. 비공개 gist `exam-study-sync` 하나에 `data.json` · `widget.json` · 주간 `backup-날짜.json`(최근 4개)

## 위젯 (Scriptable)
1. App Store에서 **Scriptable** 설치
2. 앱 **설정 → Scriptable 위젯 → 로더 복사** → Scriptable 새 스크립트에 붙여 넣기
3. 홈 · 잠금 화면에 Scriptable 위젯 추가 → Parameter: 비움(기본) · 디데이 · 오늘 · 점수
- 위젯 본체(`src/widget/core.js`)는 앱과 함께 배포되어 로더가 자동으로 받습니다. 위젯에는 토큰을 넣지 않습니다.

## 개발
```
npm install
npm run dev      # http://localhost:5173  (?demo 로 둘러보기 데이터)
npm test
npm run build
npm run audit    # dev 서버를 띄운 뒤 · 아이폰 · 아이패드 크기 모든 화면 점검
```

예전 어학 스터디 앱은 `backup/exam-study-v2`, '스터디 대시보드'는 `backup/study-dashboard-v1` 브랜치에 있습니다.
