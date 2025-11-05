# 테스트 전략 및 구조

테트리스 게임 프로젝트의 완전한 테스트 인프라입니다.

## 📋 테스트 디렉토리 구조

```
tests/
├── unit/                 # 단위 테스트
│   ├── core/            # Core 계층
│   │   ├── Game.test.ts
│   │   ├── Board.test.ts
│   │   ├── Piece.test.ts
│   │   ├── Tetromino.test.ts
│   │   └── Collision.test.ts
│   ├── systems/         # Systems 계층 (예정)
│   ├── models/          # Models 계층
│   │   ├── types.test.ts
│   │   ├── game-state.test.ts
│   │   ├── board-state.test.ts
│   │   └── tetromino-data.test.ts
│   ├── utils/           # Utils 계층
│   │   ├── constants.test.ts
│   │   ├── math.test.ts
│   │   └── validators.test.ts
│   └── ui/              # UI 계층 (예정)
├── integration/         # 통합 테스트
│   ├── game-flow.test.ts
│   ├── board-piece-interaction.test.ts
│   └── collision-gravity-interaction.test.ts
├── fixtures/            # 테스트 데이터
│   ├── game-states.ts
│   ├── boards.ts
│   └── pieces.ts
├── helpers/             # 테스트 헬퍼
│   ├── test-utils.ts
│   └── matchers.ts
└── README.md            # 이 파일
```

## 🎯 테스트 커버리지 목표

- 전체 프로젝트: 80%+
- Core 계층: 100% (핵심 로직)
- Utils 계층: 90%+ (순수 함수)
- Models 계층: 85%+ (타입과 상수)
- Systems 계층: 85%+ (게임 시스템)
- UI 계층: 70%+ (렌더링)

## 🚀 필수 명령어

```bash
npm run test              # 모든 테스트 실행
npm run test:watch       # 감시 모드 (TDD)
npm run test:coverage    # 커버리지 리포트
npm run test -- Board.test.ts  # 특정 파일만
```
