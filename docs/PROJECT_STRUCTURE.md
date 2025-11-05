# 테트리스 게임 - 프로젝트 구조 개요

## 빠른 참고

### 핵심 디렉토리 맵

```
tetris_prj/
├── src/                    ← 모든 소스 코드
│   ├── core/              ← 게임 핵심 로직 (가장 중요!)
│   ├── systems/           ← 게임 시스템 (라인 클리어, 점수 등)
│   ├── models/            ← 데이터 타입과 상태
│   ├── ui/                ← 화면 렌더링 및 입력
│   └── utils/             ← 헬퍼 함수와 상수
│
├── tests/                 ← 모든 테스트
│   ├── unit/              ← 개별 모듈 테스트
│   ├── integration/       ← 통합 기능 테스트
│   └── fixtures/          ← 테스트 데이터
│
├── docs/                  ← 프로젝트 문서
│   ├── ARCHITECTURE.md    ← 시스템 설계
│   ├── API.md             ← API 명세
│   ├── GAME_RULES.md      ← 게임 규칙
│   ├── DEVELOPMENT.md     ← 개발 가이드
│   └── PROJECT_STRUCTURE.md ← 이 문서
│
├── public/                ← 웹 정적 파일
│   ├── index.html         ← 게임 페이지
│   └── styles.css         ← 게임 스타일
│
├── package.json           ← 프로젝트 설정
├── tsconfig.json          ← TypeScript 설정
├── jest.config.js         ← 테스트 설정
└── README.md              ← 프로젝트 소개
```

---

## 계층별 상세 구조

### 1. Core Layer (`src/core/`)

게임의 핵심 로직을 담당합니다. **가장 중요한 부분입니다.**

#### 파일별 책임

| 파일 | 책임 | 핵심 클래스 |
|------|------|-----------|
| `game.ts` | 게임 전체 관리 | `Game` |
| `board.ts` | 게임 보드 관리 | `Board` |
| `tetromino.ts` | 블록 정의 | `Tetromino` |
| `piece.ts` | 떨어지는 블록 | `Piece` |
| `collision.ts` | 충돌 감지 | `Collision` |

#### 클래스 다이어그램

```
Game (게임 메인)
├── Board (보드)
│   └── Cell[] (격자)
│
├── Piece (현재 블록)
│   └── Tetromino (블록 모양)
│       └── rotations (회전 상태)
│
└── Collision (충돌 감지)
```

#### 의존성 흐름

```
Game
  ↓
Board, Piece, Collision
  ↓
Tetromino, models
```

---

### 2. Systems Layer (`src/systems/`)

게임의 각 시스템을 구현합니다.

#### 파일별 책임

| 파일 | 책임 | 관계도 |
|------|------|--------|
| `line-clear.ts` | 라인 감지 및 제거 | Board 상태 변경 |
| `scoring.ts` | 점수 계산 | Game 점수 업데이트 |
| `gravity.ts` | 자동 하강 | Game 업데이트 루프 |
| `rotation.ts` | 블록 회전 | Piece, Collision 사용 |
| `input.ts` | 사용자 입력 처리 | Game 상태 변경 |

#### 각 시스템의 위치

```
Game Update Loop
    ↓
Input System ← 사용자 키 입력
    ↓
Gravity System ← 자동으로 블록 떨어짐
    ↓
Collision System ← 충돌 감지
    ↓
Line Clear System ← 라인 클리어 확인
    ↓
Scoring System ← 점수 계산
```

---

### 3. Models Layer (`src/models/`)

데이터 타입과 상태를 정의합니다.

#### 파일별 내용

| 파일 | 내용 |
|------|------|
| `game-state.ts` | GameState 인터페이스 |
| `board-state.ts` | BoardState, Cell 인터페이스 |
| `tetromino-data.ts` | 테트로미노 정의 데이터 |
| `types.ts` | Position, Direction 등 공통 타입 |

#### 타입 계층

```
GameState (최상위)
├── BoardState
│   └── Cell[] (격자)
├── Piece
│   └── Tetromino
└── 점수, 레벨 등
```

---

### 4. UI Layer (`src/ui/`)

화면 표시 및 사용자 입력을 처리합니다.

#### 파일별 책임

| 파일 | 책임 |
|------|------|
| `renderer.ts` | Renderer 인터페이스 (추상화) |
| `canvas-renderer.ts` | Canvas를 사용한 렌더링 구현 |
| `input-handler.ts` | 키보드 입력 감지 |
| `display.ts` | UI 요소 (점수, 레벨 등) |

#### 렌더링 파이프라인

```
Game State
    ↓
Renderer.render()
    ↓
Canvas (HTML5)
    ↓
브라우저 표시
```

---

### 5. Utils Layer (`src/utils/`)

공통 함수와 상수를 제공합니다.

#### 파일별 내용

| 파일 | 내용 |
|------|------|
| `constants.ts` | 게임 설정값 (보드 크기, 색상 등) |
| `math.ts` | clamp, 범위 확인 등 수학 함수 |
| `validators.ts` | 입력 검증 함수 |

---

## 파일별 구현 예시

### Core Layer 구현 순서

#### 1단계: Types 정의 (`src/models/types.ts`)
```typescript
export interface Cell {
  occupied: boolean
  color: string | null
}

export enum Direction {
  LEFT, RIGHT, DOWN
}
```

---

#### 2단계: Board 구현 (`src/core/board.ts`)
```typescript
export class Board {
  private grid: Cell[][]

  constructor(width: number, height: number) {
    // 2D 배열 초기화
  }

  isCellOccupied(row: number, col: number): boolean {
    // 셀이 점유되었는지 확인
  }
}
```

---

#### 3단계: Tetromino 구현 (`src/core/tetromino.ts`)
```typescript
export class Tetromino {
  private id: string
  private rotations: boolean[][][]

  getShape(): boolean[][] {
    // 현재 회전 상태의 모양 반환
  }

  rotate(): Tetromino {
    // 회전된 새로운 Tetromino 반환
  }
}
```

---

#### 4단계: Piece 구현 (`src/core/piece.ts`)
```typescript
export class Piece {
  private tetromino: Tetromino
  private x: number
  private y: number

  moveLeft(): Piece {
    return new Piece(this.tetromino, this.x - 1, this.y)
  }
}
```

---

#### 5단계: Collision 구현 (`src/core/collision.ts`)
```typescript
export class Collision {
  static canMove(piece: Piece, board: Board, direction: Direction): boolean {
    // 이동 가능 여부 확인
  }
}
```

---

#### 6단계: Game 구현 (`src/core/game.ts`)
```typescript
export class Game {
  private board: Board
  private currentPiece: Piece

  update(deltaTime: number): void {
    // 게임 로직 업데이트
  }
}
```

---

## 모듈 간 통신

### 단방향 의존성 규칙

```
Game (최상위)
  ↓
Core (Board, Piece, Collision)
  ↓
Systems (점수, 라인클리어 등)
  ↓
Models (타입과 상태)
  ↓
Utils (상수와 헬퍼 함수)

규칙: 위의 모듈이 아래 모듈에만 의존
```

---

### 데이터 흐름 예시

#### 블록 이동 처리

```
1. Input System
   사용자가 ← 키 눌음

2. Game.update()
   입력을 처리

3. Piece.moveLeft()
   새로운 위치 계산

4. Collision.canMove()
   이동 가능 여부 확인

5. Board 업데이트 (아직 안 함)
   확인 결과로 Board는 업데이트 안 함
   (착지할 때만 Board 업데이트)

6. Renderer.render()
   새로운 Piece 위치 표시
```

---

## 테스트 구조

### 단위 테스트 조직

```
tests/unit/
├── core/
│   ├── game.test.ts          ← Game 클래스 테스트
│   ├── board.test.ts         ← Board 클래스 테스트
│   ├── tetromino.test.ts     ← Tetromino 클래스 테스트
│   ├── piece.test.ts         ← Piece 클래스 테스트
│   └── collision.test.ts     ← Collision 클래스 테스트
│
├── systems/
│   ├── line-clear.test.ts    ← 라인 클리어 로직 테스트
│   ├── scoring.test.ts       ← 점수 계산 테스트
│   ├── gravity.test.ts       ← 중력 시스템 테스트
│   ├── rotation.test.ts      ← 회전 시스템 테스트
│   └── input.test.ts         ← 입력 처리 테스트
│
└── utils/
    ├── constants.test.ts     ← 상수 검증
    ├── math.test.ts          ← 수학 함수 테스트
    └── validators.test.ts    ← 검증 함수 테스트
```

---

### 테스트 커버리지 목표

| 계층 | 목표 |
|------|------|
| Core | 95%+ (중요함) |
| Systems | 90%+ |
| Utils | 100% |
| UI | 80%+ |

---

## 빌드 및 배포

### 빌드 구조

```
Source Code (TypeScript)
    ↓
TypeScript Compiler
    ↓
JavaScript (dist/)
    ↓
Webpack (optional)
    ↓
Bundle.js
    ↓
public/index.html에서 로드
```

---

### 파일 생성 순서

프로젝트를 처음부터 만드는 경우:

```
1. 폴더 생성
   mkdir src tests public docs

2. 타입 정의
   src/models/types.ts
   src/models/tetromino-data.ts

3. 핵심 게임 로직
   src/core/board.ts
   src/core/tetromino.ts
   src/core/piece.ts
   src/core/collision.ts

4. 게임 메인 클래스
   src/core/game.ts

5. 시스템
   src/systems/line-clear.ts
   src/systems/scoring.ts
   src/systems/gravity.ts
   src/systems/input.ts
   src/systems/rotation.ts

6. UI
   src/ui/renderer.ts
   src/ui/canvas-renderer.ts
   src/ui/input-handler.ts

7. 유틸리티
   src/utils/constants.ts
   src/utils/math.ts
   src/utils/validators.ts

8. 진입점
   src/index.ts
   public/index.html
```

---

## 파일 크기 참고

각 파일의 예상 라인 수:

| 파일 | 예상 크기 |
|------|---------|
| game.ts | 200-300줄 |
| board.ts | 150-200줄 |
| tetromino.ts | 100-150줄 |
| piece.ts | 100-150줄 |
| collision.ts | 100-150줄 |
| 각 system | 80-120줄 |
| renderer | 200-300줄 |
| 전체 src | 2000-3000줄 |

---

## 아키텍처 원칙

### 1. 단일 책임 원칙
- 각 클래스는 하나의 일만 함
- Board는 보드만, Game은 게임 흐름만

### 2. 의존성 역전
- 구체적인 클래스가 아니라 인터페이스에 의존
- Renderer 인터페이스를 구현한 어떤 렌더러도 사용 가능

### 3. 불변성
- Board와 Piece는 상태를 변경하지 않고 새로운 인스턴스 반환
- 이전 상태를 항상 보존할 수 있음

### 4. 테스트 용이성
- 각 모듈을 독립적으로 테스트 가능
- Mock 객체로 의존성 제거 가능

---

## 의존성 그래프

```
┌─────────────────────────────────────────────┐
│              Game                           │
│ (메인 제어)                                  │
└────┬────────────────────┬────────────┬──────┘
     │                    │            │
┌────▼─────┐    ┌────────▼───┐   ┌───▼──────┐
│ Board    │    │ Piece      │   │Systems   │
│ (격자)   │    │ (블록)     │   │ (기능)   │
└────┬─────┘    │            │   └──────────┘
     │          │            │
     └──────────┼────────────┘
                │
         ┌──────▼──────┐
         │ Collision  │
         │ (충돌감지)  │
         └─────┬──────┘
               │
        ┌──────▼───────┐
        │ Tetromino   │
        │ (블록정의)   │
        └─────────────┘
```

---

## 디렉토리별 명명 규칙

| 대상 | 규칙 | 예시 |
|------|------|------|
| 폴더 | kebab-case | `src/systems/` |
| 파일 | kebab-case (ts) | `line-clear.ts` |
| 클래스 | PascalCase | `class Game` |
| 함수 | camelCase | `function canMove()` |
| 상수 | UPPER_CASE | `BOARD_WIDTH` |
| 변수 | camelCase | `currentPiece` |

---

## 빠른 시작 체크리스트

새로운 기능을 추가할 때:

- [ ] 타입 정의 먼저 (`src/models/`)
- [ ] 핵심 로직 구현 (`src/core/` 또는 `src/systems/`)
- [ ] 테스트 작성 (`tests/unit/`)
- [ ] Game 클래스에 통합
- [ ] UI 업데이트 (필요시)
- [ ] 문서 업데이트

---

이 문서를 참고하여 프로젝트 구조를 이해하고 개발을 시작할 수 있습니다.
