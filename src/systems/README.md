# Systems Layer - 게임 시스템

게임의 각 메커니즘을 구현하는 시스템 계층입니다.

## 📂 구조

```
systems/
├── line-clear.ts    # 라인 클리어 로직
├── scoring.ts       # 점수 계산
├── gravity.ts       # 자동 하강
├── rotation.ts      # 블록 회전
├── input.ts         # 사용자 입력
└── index.ts         # 모듈 export
```

## 📄 파일 설명

### line-clear.ts
- 완성 라인 감지 및 제거
- 라인 드롭 처리

### scoring.ts
- 점수 계산 공식 구현
- 레벨 기반 점수 보너스

### gravity.ts
- 레벨별 하강 속도 관리
- 자동 낙하 타이밍 계산

### rotation.ts
- 기본 회전 처리
- 벽 킥(Wall Kick) 처리
- SRS(Super Rotation System) 구현

### input.ts
- 키보드 입력 처리
- DAS(Delayed Auto Shift) 구현
- 입력 버퍼 관리

## 🎯 설계 원칙

- 단일 책임: 각 시스템은 한 가지 메커니즘만 담당
- 느슨한 결합: 시스템 간 의존성 최소화
- 테스트 가능: 각 시스템을 독립적으로 테스트 가능

더 자세한 정보는 `docs/API.md`를 참고하세요.
