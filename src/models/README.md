# Models Layer - 데이터 모델

게임의 데이터 구조와 타입을 정의하는 계층입니다.

## 📂 구조

```
models/
├── types.ts             # 기본 타입 정의
├── game-state.ts        # 게임 상태 인터페이스
├── board-state.ts       # 보드 상태 인터페이스
├── tetromino-data.ts    # 테트로미노 데이터
└── index.ts             # 모듈 export
```

## 📄 파일 설명

### types.ts
- Position, Direction, Cell 등 기본 타입
- 공용 인터페이스 정의

### game-state.ts
- GameState 인터페이스
- 게임 전체 상태 정의

### board-state.ts
- BoardState, Cell 인터페이스
- 보드 격자 상태 정의

### tetromino-data.ts
- 7가지 테트로미노 데이터
- 회전 상태 정의

## 🎯 설계 원칙

- 인터페이스 기반: 구현이 아닌 계약을 정의
- 불변성: 상태는 읽기 전용 구조로 정의
- 명확성: 모든 타입을 명시적으로 정의

더 자세한 정보는 `docs/API.md`를 참고하세요.
