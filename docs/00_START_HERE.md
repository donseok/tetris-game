# 🎮 테트리스 게임 프로젝트 - 시작 가이드

**여기서부터 시작하세요!** 이 문서는 프로젝트의 모든 문서를 안내합니다.

---

## 📦 프로젝트 완성도

✅ **시스템 아키텍처 설계** - 100% 완료
✅ **API 명세서** - 100% 완료
✅ **게임 규칙 문서** - 100% 완료
✅ **개발 가이드** - 100% 완료
✅ **프로젝트 구조 가이드** - 100% 완료
✅ **시각적 다이어그램** - 100% 완료

**총 문서**: 7개
**총 라인수**: 4,693줄
**총 크기**: 128KB

---

## 🚀 빠른 시작 (5분)

### 1단계: 이 파일 읽기 (현재)
지금 읽고 있습니다! ✓

### 2단계: 다음 우선순위 문서 읽기
아래의 [당신의 역할별 가이드](#당신의-역할별-가이드)를 보세요.

### 3단계: 프로젝트 시작
```bash
npm install
npm run build
npm test
npm run dev
```

---

## 👥 당신의 역할별 가이드

### 🆕 새로운 개발자 (처음 시작)
```
1️⃣ README.md (3분)
   - 전체 문서 개요

2️⃣ PROJECT_STRUCTURE.md (10분)
   - 파일 구조 이해

3️⃣ ARCHITECTURE.md (15분)
   - 전체 아키텍처 이해

4️⃣ VISUAL_GUIDE.md (10분)
   - 다이어그램으로 시각화

5️⃣ DEVELOPMENT.md (20분)
   - 개발 환경 설정

6️⃣ GAME_RULES.md (15분)
   - 게임 규칙 숙지

7️⃣ API.md (필요시 참고)
   - 코드 작성 중 참조

총 소요 시간: 약 1시간 30분
```

### 👨‍💻 개발자 (기능 구현)
```
1️⃣ GAME_RULES.md (10분)
   - 구현할 기능의 규칙 확인

2️⃣ ARCHITECTURE.md (5분)
   - 영향 범위 확인

3️⃣ API.md (필요시)
   - 관련 API 및 타입 확인

4️⃣ DEVELOPMENT.md
   - 테스트 작성 가이드
   - 코딩 컨벤션
   - 디버깅 팁

5️⃣ 코드 작성 시작!

총 소요 시간: 약 30분 + 개발 시간
```

### 🏗️ 아키텍트 (설계/리뷰)
```
1️⃣ ARCHITECTURE.md (20분)
   - 전체 시스템 설계 검토

2️⃣ VISUAL_GUIDE.md (15분)
   - 아키텍처 다이어그램 검토

3️⃣ PROJECT_STRUCTURE.md (10분)
   - 파일 구조 검토

4️⃣ API.md (필요시)
   - API 설계 검토

5️⃣ DEVELOPMENT.md
   - 코딩 컨벤션 검토
   - 테스트 전략 검토

총 소요 시간: 약 1시간
```

### 🧪 QA/테스터
```
1️⃣ GAME_RULES.md (필독)
   - 게임 규칙 완벽 숙지

2️⃣ DEVELOPMENT.md
   - 테스트 작성 가이드
   - 문제 해결 방법

3️⃣ API.md (필요시)
   - API 동작 방식 이해

총 소요 시간: 약 1시간
```

### 📊 프로젝트 매니저
```
1️⃣ README.md (3분)
   - 문서 개요

2️⃣ PROJECT_STRUCTURE.md (10분)
   - 프로젝트 구조

3️⃣ DEVELOPMENT.md
   - 배포 가이드
   - 일정 추정

총 소요 시간: 약 30분
```

---

## 📄 모든 문서 한눈에 보기

### 문서 목록 및 목적

| 문서 | 크기 | 대상 | 목적 |
|------|------|------|------|
| **README.md** | 330줄 | 모두 | 문서 인덱스 및 개요 |
| **PROJECT_STRUCTURE.md** | 516줄 | 신규 개발자 | 파일 구조 이해 |
| **ARCHITECTURE.md** | 590줄 | 아키텍트, 리드 | 시스템 아키텍처 설계 |
| **API.md** | 922줄 | 개발자 | 클래스 및 함수 API |
| **GAME_RULES.md** | 830줄 | 모든 개발자, QA | 게임 규칙 상세 |
| **DEVELOPMENT.md** | 907줄 | 개발자 | 개발 가이드 및 베스트 프랙티스 |
| **VISUAL_GUIDE.md** | 598줄 | 아키텍트, 리드 | 시각적 다이어그램 |

### 문서 읽기 난이도

```
쉬움 ────────────────────────────────── 어려움
│
├─ README.md
├─ GAME_RULES.md
├─ PROJECT_STRUCTURE.md
├─ VISUAL_GUIDE.md
│
├─ DEVELOPMENT.md
├─ ARCHITECTURE.md
│
└─ API.md
```

---

## 🎯 자주 찾는 질문별 문서

### "게임 규칙이 뭐예요?"
→ **GAME_RULES.md** 참고

### "프로젝트 구조가 어떻게 되나요?"
→ **PROJECT_STRUCTURE.md** 또는 **VISUAL_GUIDE.md** 참고

### "API는 어떻게 사용하나요?"
→ **API.md** 참고

### "새 기능을 추가하려면?"
→ **DEVELOPMENT.md**의 "모듈 개발 가이드" 참고

### "버그를 찾았어요. 디버깅은?"
→ **DEVELOPMENT.md**의 "디버깅 팁" 참고

### "전체 시스템이 어떻게 동작하나요?"
→ **ARCHITECTURE.md** 또는 **VISUAL_GUIDE.md** 참고

### "테스트는 어떻게 작성하나요?"
→ **DEVELOPMENT.md**의 "테스트 작성 가이드" 참고

### "배포는 어떻게 하나요?"
→ **DEVELOPMENT.md**의 "배포 가이드" 참고

---

## 📚 추천 학습 경로

### 초급 (전체 이해하기)
```
1. README.md
   ↓
2. PROJECT_STRUCTURE.md
   ↓
3. GAME_RULES.md (게임 규칙)
   ↓
4. ARCHITECTURE.md (전체 구조)
   ↓
5. VISUAL_GUIDE.md (다이어그램)

소요 시간: 1-2시간
```

### 중급 (개발 준비하기)
```
초급 과정 완료 후
   ↓
1. DEVELOPMENT.md (환경 설정)
   ↓
2. API.md (주요 클래스)
   ↓
3. 샘플 코드 작성
   ↓
4. 테스트 작성

소요 시간: 1-2시간 + 실습
```

### 고급 (깊이 있게 배우기)
```
중급 과정 완료 후
   ↓
1. ARCHITECTURE.md (상세 읽기)
   ↓
2. API.md (모든 API 숙지)
   ↓
3. DEVELOPMENT.md (고급 주제)
   ↓
4. 복잡한 기능 구현

소요 시간: 2-3시간 + 실습
```

---

## 🔑 핵심 개념

### 5계층 아키텍처
```
UI Layer       ← 화면과 입력
Game Control   ← 게임 제어
Core Logic     ← 핵심 로직
Systems        ← 게임 시스템
Models/Utils   ← 데이터와 유틸
```

**자세히**: ARCHITECTURE.md

### 주요 클래스
```
Game       - 게임 메인 제어
Board      - 게임 보드
Tetromino  - 블록 정의
Piece      - 떨어지는 블록
Collision  - 충돌 감지
```

**자세히**: API.md

### 게임 루프
```
Input → Logic → Collision → LineClearing → Render
```

**자세히**: VISUAL_GUIDE.md

---

## ✅ 체크리스트

### 프로젝트 시작 전
- [ ] README.md 읽기
- [ ] PROJECT_STRUCTURE.md 읽기
- [ ] ARCHITECTURE.md 읽기
- [ ] 개발 환경 설정 (DEVELOPMENT.md)

### 개발 시작 전
- [ ] GAME_RULES.md 숙지
- [ ] API.md 숙지
- [ ] 코딩 컨벤션 확인 (DEVELOPMENT.md)
- [ ] 테스트 작성 방법 확인 (DEVELOPMENT.md)

### 배포 전
- [ ] 모든 테스트 통과
- [ ] 배포 체크리스트 확인 (DEVELOPMENT.md)
- [ ] 문서 최신화

---

## 💡 팁 & 트릭

### VS Code에서 빠르게 네비게이션하기
```
Ctrl+Shift+P (또는 Cmd+Shift+P)
> "Go to File" 입력
docs/ARCHITECTURE.md 검색하여 열기
```

### 문서 내에서 검색하기
```
Ctrl+F (또는 Cmd+F)로 키워드 검색
예: "게임 오버", "라인 클리어", "점수"
```

### 병렬 읽기
```
여러 탭에서 문서 열어놓고 읽기
ARCHITECTURE.md와 VISUAL_GUIDE.md를
동시에 보며 이해도 높이기
```

---

## 🎓 학습 팁

### 1. 큰 그림 먼저
- ARCHITECTURE.md로 전체 구조 파악
- VISUAL_GUIDE.md의 다이어그램 보기

### 2. 상세히 이해하기
- API.md로 각 클래스 이해
- GAME_RULES.md로 게임 메커니즘 이해

### 3. 실습하며 배우기
- DEVELOPMENT.md 따라 샘플 코드 작성
- 테스트 코드 작성해보기

### 4. 참고하며 개발하기
- API.md를 옆에 놓고 개발
- 디버깅 팁 활용 (DEVELOPMENT.md)

---

## 🚨 흔한 실수와 해결법

### 실수 1: 문서를 순서대로 읽기
**문제**: 문서가 길어서 지루함
**해결**: [당신의 역할별 가이드](#당신의-역할별-가이드)를 따르세요

### 실수 2: API.md만 읽고 코딩 시작
**문제**: 아키텍처를 이해하지 못하고 잘못된 설계
**해결**: 먼저 ARCHITECTURE.md를 읽으세요

### 실수 3: 게임 규칙을 모르고 개발
**문제**: 구현한 기능이 규칙과 맞지 않음
**해결**: GAME_RULES.md를 반드시 읽으세요

### 실수 4: 문서를 일회성으로만 읽기
**문제**: 개발하다 필요한 정보를 못 찾음
**해결**: 북마크하고 자주 참고하세요

---

## 🔗 문서 간 연결

```
이 파일 (START_HERE.md)
    │
    ├─→ README.md (문서 인덱스)
    │
    ├─→ PROJECT_STRUCTURE.md (파일 구조)
    │   └─→ ARCHITECTURE.md (상세 구조)
    │
    ├─→ ARCHITECTURE.md (전체 설계)
    │   └─→ VISUAL_GUIDE.md (다이어그램)
    │
    ├─→ GAME_RULES.md (게임 규칙)
    │   └─→ API.md (구현 방법)
    │
    ├─→ API.md (API 명세)
    │   └─→ DEVELOPMENT.md (개발 방법)
    │
    └─→ DEVELOPMENT.md (개발 가이드)
        └─→ ARCHITECTURE.md (설계 참고)
```

---

## 🎯 다음 단계

### 지금 바로 하기
1. [ ] 당신의 역할에 맞는 문서 읽기
2. [ ] 필요한 추가 문서 읽기
3. [ ] 개발 환경 설정 (DEVELOPMENT.md)
4. [ ] `npm install` 실행

### 이후 작업
1. [ ] 첫 번째 모듈 구현
2. [ ] 테스트 작성
3. [ ] 코드 리뷰 요청
4. [ ] 피드백 반영

---

## 📞 도움말

### 질문이 있을 때
1. 먼저 [자주 찾는 질문별 문서](#자주-찾는-질문별-문서)를 확인하세요
2. 해당 문서에서 검색(Ctrl+F)하세요
3. 문서의 목차를 활용하세요

### 문서에 오류가 있으면
1. README.md의 [FAQ](#-faq) 섹션 확인
2. 아키텍트에게 보고

### 더 많은 정보가 필요하면
1. 각 문서의 "추가 참고" 섹션 확인
2. 코드의 주석 읽기
3. 팀원에게 질문하기

---

## 🎉 축하합니다!

당신은 이제 테트리스 게임 프로젝트에 참여할 준비가 되었습니다!

### 다음 단계
1. **README.md** 읽기 (3분)
2. 당신의 역할에 맞는 문서 읽기
3. 개발 시작!

---

**Happy Coding! 🚀**

*마지막 업데이트: 2024년 11월*
