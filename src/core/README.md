# Core Layer - 게임 핵심 로직

게임의 기본 엔티티와 로직을 구현하는 핵심 계층입니다.

## 📂 구조

```
core/
├── game.ts          # 게임 메인 클래스
├── board.ts         # 게임 보드
├── tetromino.ts     # 테트로미노 정의
├── piece.ts         # 떨어지는 블록
├── collision.ts     # 충돌 감지
└── index.ts         # 모듈 export
```

## 📄 파일 설명

### game.ts
- Game 클래스: 전체 게임 라이프사이클 관리
- 책임: 상태 관리, 업데이트 루프, 렌더링 조정

### board.ts
- Board 클래스: 10×20 게임 보드 관리
- 책임: 격자 상태 관리, 라인 클리어, 셀 조회

### tetromino.ts
- Tetromino 클래스: 7가지 블록 타입 정의
- 책임: 블록 모양, 색상, 회전 상태 정의

### piece.ts
- Piece 클래스: 현재 떨어지는 블록
- 책임: 위치, 회전 상태, 이동

### collision.ts
- Collision 클래스: 충돌 감지 로직
- 책임: 이동 가능 여부, 회전 가능 여부, 벽 킥

## 🎯 설계 원칙

- **불변성**: Board와 Piece는 새로운 인스턴스 반환
- **단일 책임**: 각 클래스는 하나의 책임만 수행
- **명확한 인터페이스**: 외부는 공개 메서드를 통해서만 접근

## 📝 사용 예시

```typescript
import { Game } from './game'
import { CanvasRenderer } from '@ui/canvas-renderer'

const game = new Game(10, 20, renderer, inputHandler)
game.initialize()
game.start()
```

더 자세한 정보는 `docs/API.md`를 참고하세요.
