# 테트리스 게임 - 시스템 아키텍처 설계

## 목차
1. [프로젝트 개요](#프로젝트-개요)
2. [전체 시스템 아키텍처](#전체-시스템-아키텍처)
3. [디렉토리 구조](#디렉토리-구조)
4. [핵심 컴포넌트 설명](#핵심-컴포넌트-설명)
5. [데이터 흐름](#데이터-흐름)
6. [기술 스택](#기술-스택)
7. [설계 원칙](#설계-원칙)

---

## 프로젝트 개요

### 프로젝트명
클래식 테트리스 게임

### 목표
- 원본 테트리스 게임의 핵심 메커니즘 구현
- 모듈화되고 확장 가능한 아키텍처
- 높은 코드 품질과 유지보수성
- 단위 테스트 가능한 설계

### 주요 기능
- 게임 보드 렌더링
- 테트로미노(Tetromino) 블록 관리
- 충돌 감지 및 라인 클리어
- 점수 시스템
- 게임 상태 관리
- 난이도 조절
- 사용자 입력 처리

---

## 전체 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                         UI Layer                             │
│  (Renderer / Display / Input Handler)                        │
└─────────────┬───────────────────────────────┬───────────────┘
              │                               │
┌─────────────▼──────────────┐     ┌─────────▼──────────────┐
│   Game Controller          │     │  Input Manager         │
│  (Game Loop / State Mgmt)  │     │  (Keyboard/Input)      │
└─────────────┬──────────────┘     └────────────────────────┘
              │
┌─────────────▼──────────────────────────────────────────────┐
│            Core Game Logic Layer                            │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Board   │  │ Tetromino│  │Collision │  │Score     │   │
│  │ Manager  │  │ Manager  │  │Detection │  │System    │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │ Rotation │  │ Movement │  │Line Clear│                  │
│  │ System   │  │ Handler  │  │Logic     │                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
│                                                              │
└────────┬─────────────────────────────────────────────────┬──┘
         │                                                 │
┌────────▼────────────────┐              ┌────────────────▼──┐
│   Game State            │              │  Constants &      │
│   (Data Models)         │              │  Configuration    │
└─────────────────────────┘              └───────────────────┘
```

### 아키텍처 특징

| 특징 | 설명 |
|------|------|
| **계층 분리** | UI, 제어 로직, 게임 로직의 명확한 분리 |
| **단일 책임** | 각 모듈은 하나의 책임만 수행 |
| **느슨한 결합** | 모듈 간 의존성 최소화 |
| **높은 응집도** | 관련 기능들이 함께 정의됨 |
| **테스트 가능성** | 각 계층을 독립적으로 테스트 가능 |

---

## 디렉토리 구조

```
tetris_prj/
├── docs/                           # 문서
│   ├── ARCHITECTURE.md             # 아키텍처 설계 (현재 문서)
│   ├── API.md                      # API 명세
│   ├── GAME_RULES.md               # 게임 규칙 상세
│   └── DEVELOPMENT.md              # 개발 가이드
│
├── src/                            # 소스 코드
│   ├── core/                       # 핵심 게임 로직
│   │   ├── game.ts                 # 게임 메인 클래스
│   │   ├── board.ts                # 게임 보드 관리
│   │   ├── tetromino.ts            # 테트로미노 정의 및 관리
│   │   ├── piece.ts                # 현재 떨어지는 블록
│   │   └── collision.ts            # 충돌 감지
│   │
│   ├── systems/                    # 게임 시스템
│   │   ├── line-clear.ts           # 라인 클리어 로직
│   │   ├── scoring.ts              # 점수 계산 시스템
│   │   ├── gravity.ts              # 중력 및 속도 관리
│   │   ├── rotation.ts             # 블록 회전 시스템
│   │   └── input.ts                # 사용자 입력 처리
│   │
│   ├── models/                     # 데이터 모델
│   │   ├── board-state.ts          # 보드 상태
│   │   ├── game-state.ts           # 게임 상태
│   │   ├── tetromino-data.ts       # 테트로미노 데이터
│   │   └── types.ts                # 공통 타입 정의
│   │
│   ├── ui/                         # UI 관련 (멀티 플랫폼 지원)
│   │   ├── renderer.ts             # 렌더링 인터페이스
│   │   ├── canvas-renderer.ts      # Canvas 기반 렌더러
│   │   ├── input-handler.ts        # 입력 처리
│   │   └── display.ts              # 디스플레이 관리
│   │
│   ├── utils/                      # 유틸리티
│   │   ├── constants.ts            # 상수 정의
│   │   ├── math.ts                 # 수학 함수
│   │   └── validators.ts           # 검증 함수
│   │
│   └── index.ts                    # 진입점
│
├── tests/                          # 테스트 파일
│   ├── unit/                       # 단위 테스트
│   │   ├── core/
│   │   ├── systems/
│   │   └── utils/
│   │
│   ├── integration/                # 통합 테스트
│   │   └── game-flow.test.ts
│   │
│   └── fixtures/                   # 테스트 픽스처
│       └── game-states.ts
│
├── public/                         # 정적 자산 (웹용)
│   ├── index.html                  # HTML 진입점
│   ├── styles.css                  # 스타일시트
│   └── favicon.ico
│
├── scripts/                        # 빌드 및 유틸리티 스크립트
│   ├── build.js
│   └── dev.js
│
├── package.json                    # 프로젝트 설정
├── tsconfig.json                   # TypeScript 설정
├── .eslintrc.json                  # ESLint 설정
├── jest.config.js                  # Jest 테스트 설정
├── README.md                       # 프로젝트 소개
└── .gitignore                      # Git 무시 파일
```

---

## 핵심 컴포넌트 설명

### 1. Core Layer (핵심 게임 로직)

#### 1.1 Game Class (`core/game.ts`)
**책임**: 게임의 전체 생명주기 관리

```typescript
// 주요 메서드
- constructor(width, height)
- initialize()
- update(deltaTime)
- render()
- start()
- pause()
- resume()
- gameOver()
- reset()
```

**상태 관리**:
- `IDLE`: 게임 준비 상태
- `PLAYING`: 게임 진행 중
- `PAUSED`: 게임 일시정지
- `GAME_OVER`: 게임 종료

#### 1.2 Board Class (`core/board.ts`)
**책임**: 게임 보드 상태 관리

```typescript
// 주요 구조
- grid: number[][] (20x10 격자)
- width: number
- height: number

// 주요 메서드
- isCellOccupied(row, col): boolean
- placePiece(piece)
- clearLines(): number
- isLineFull(row): boolean
- getCompletedLines(): number[]
```

**핵심 특징**:
- 불변성 유지 (새로운 상태 생성)
- 효율적인 라인 클리어 알고리즘
- 충돌 감지 최적화

#### 1.3 Tetromino Class (`core/tetromino.ts`)
**책임**: 테트로미노 블록 정의 및 관리

```typescript
// 7가지 테트로미노 타입
- I (직선, 파란색)
- O (사각형, 노란색)
- T (T자, 보라색)
- S (S자, 녹색)
- Z (Z자, 빨간색)
- J (J자, 파란색)
- L (L자, 주황색)

// 주요 메서드
- getShape(): boolean[][]
- rotate(clockwise): Tetromino
- canRotate(): boolean
```

**데이터 구조**:
```typescript
interface TetrominoData {
  id: string;
  color: string;
  rotations: boolean[][][] // 4가지 회전 상태
}
```

#### 1.4 Piece Class (`core/piece.ts`)
**책임**: 현재 떨어지는 블록의 위치와 상태 관리

```typescript
// 주요 속성
- tetromino: Tetromino
- x: number (열 위치)
- y: number (행 위치)
- rotationState: number

// 주요 메서드
- moveLeft()
- moveRight()
- moveDown()
- rotate()
- getAbsolutePosition(): Cell[]
```

#### 1.5 Collision Class (`core/collision.ts`)
**책임**: 충돌 감지 로직

```typescript
// 주요 메서드
- canMovePiece(piece, board, direction): boolean
- canRotatePiece(piece, board): boolean
- isGameOver(piece, board): boolean
- getPieceCollisions(piece, board): Cell[]
```

**최적화**:
- AABB (Axis-Aligned Bounding Box) 기반 충돌 감지
- 빠른 조기 종료 로직

### 2. Systems Layer (게임 시스템)

#### 2.1 Line Clear System (`systems/line-clear.ts`)
**책임**: 완성된 라인 감지 및 제거

```typescript
- detectCompletedLines(board): number[]
- clearLines(board, lineIndices): Board
- dropPieces(board, clearedLineIndices): Board
```

**알고리즘**:
- 보드 하단부터 상단으로 스캔
- 효율적인 라인 제거
- 떨어지는 애니메이션 준비

#### 2.2 Scoring System (`systems/scoring.ts`)
**책임**: 점수 계산

```typescript
// 점수 규칙
- 1 라인 클리어: 100점
- 2 라인 클리어: 300점 (연쇄)
- 3 라인 클리어: 500점 (연쇄)
- 4 라인 클리어: 800점 (테트리스)

// 보너스
- 연속 클리어 보너스
- 난이도 승수
```

#### 2.3 Gravity System (`systems/gravity.ts`)
**책임**: 블록 낙하 속도 관리

```typescript
// 난이도에 따른 속도
- 레벨 1: 1초마다 1칸 낙하
- 레벨 2-10: 속도 증가
- 최대 속도 제한

// 메서드
- getGravityInterval(level): number
- update(deltaTime)
```

#### 2.4 Rotation System (`systems/rotation.ts`)
**책임**: 블록 회전 처리

```typescript
// SRS (Super Rotation System) 구현
- 기본 회전
- 월 킥 (Wall Kick) 처리
- 바닥 킥 (Floor Kick) 처리
```

#### 2.5 Input System (`systems/input.ts`)
**책임**: 사용자 입력 처리

```typescript
// 입력 이벤트
- LEFT / RIGHT: 좌우 이동
- DOWN: 빠른 낙하
- SPACE: 즉시 낙하
- Z / X: 회전
- P: 일시정지
```

### 3. Models Layer (데이터 모델)

#### 3.1 Game State (`models/game-state.ts`)
```typescript
interface GameState {
  status: 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER'
  score: number
  lines: number
  level: number
  currentPiece: Piece | null
  nextPiece: Tetromino
  board: Board
  startTime: number
  pauseTime: number
}
```

#### 3.2 Board State (`models/board-state.ts`)
```typescript
interface BoardState {
  cells: Cell[][]
  width: number
  height: number
  clearedLines: number[]
}

interface Cell {
  occupied: boolean
  tetriminoId: string | null
  color: string | null
}
```

#### 3.3 Types (`models/types.ts`)
```typescript
interface Position {
  x: number
  y: number
}

interface Size {
  width: number
  height: number
}

enum Direction {
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
  DOWN = 'DOWN'
}
```

### 4. UI Layer (사용자 인터페이스)

#### 4.1 Renderer Interface (`ui/renderer.ts`)
**책임**: 렌더링 추상화 (멀티 플랫폼 지원)

```typescript
interface Renderer {
  init(): void
  clear(): void
  drawBoard(board: Board): void
  drawPiece(piece: Piece): void
  drawUI(gameState: GameState): void
  drawGameOver(score: number): void
  flush(): void
}
```

#### 4.2 Canvas Renderer (`ui/canvas-renderer.ts`)
**책임**: Canvas를 이용한 실제 렌더링

```typescript
- drawCell(x, y, color)
- drawGrid()
- drawScore()
- drawLevel()
- drawNextPiece()
```

#### 4.3 Input Handler (`ui/input-handler.ts`)
**책임**: 키보드 입력 감지 및 처리

```typescript
- onKeyDown(event)
- onKeyUp(event)
- handleInput(inputState): PlayerAction
```

### 5. Utils Layer (유틸리티)

#### 5.1 Constants (`utils/constants.ts`)
```typescript
// 게임 설정
export const BOARD_WIDTH = 10
export const BOARD_HEIGHT = 20
export const CELL_SIZE = 20
export const SPAWN_Y = 0
export const SPAWN_X = 4

// 색상
export const COLORS = {
  I: '#00f0f0',
  O: '#f0f000',
  T: '#a000f0',
  // ...
}
```

---

## 데이터 흐름

### 게임 루프

```
┌─────────────────────────────────────────┐
│   Game Loop (60 FPS)                    │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│   Input Processing                      │
│   - 키보드 이벤트 수집                   │
│   - Input System 처리                   │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│   Game Update                           │
│   - Gravity System 업데이트              │
│   - 블록 위치 변경                       │
│   - 충돌 감지                           │
│   - 상태 변경                           │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│   Line Clear Detection                  │
│   - 완성 라인 감지                       │
│   - 라인 제거                           │
│   - 점수 계산                           │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│   Render                                │
│   - 보드 렌더링                          │
│   - 블록 렌더링                          │
│   - UI 렌더링                           │
└─────────────────────────────────────────┘
```

### 상태 전이

```
IDLE → PLAYING → PAUSED → PLAYING → GAME_OVER
        ↑                    ↓
        └────────────────────┘
        (재시작)
```

---

## 기술 스택

| 항목 | 선택 | 이유 |
|------|-----|------|
| **언어** | TypeScript | 타입 안정성, 개발 경험 |
| **렌더링** | Canvas 2D | 성능, 호환성 |
| **프레임워크** | Vanilla (또는 React) | 유연성, 학습용 |
| **테스트** | Jest | 표준, 좋은 개발 경험 |
| **번들러** | Webpack / Vite | 프로덕션 준비 |
| **린팅** | ESLint | 코드 품질 |

---

## 설계 원칙

### 1. SOLID 원칙

**Single Responsibility**
- 각 클래스는 하나의 변경 이유만 가짐
- Board: 보드 관리만
- Tetromino: 블록 정의만

**Open/Closed**
- 확장에 열려있고 수정에 닫혀있음
- Renderer 인터페이스로 새로운 렌더러 추가 가능

**Liskov Substitution**
- 모든 Renderer 구현체는 동일하게 동작

**Interface Segregation**
- 필요한 메서드만 노출

**Dependency Inversion**
- 추상화에 의존
- Game은 구체적인 Renderer 대신 Renderer 인터페이스에 의존

### 2. DRY (Don't Repeat Yourself)
- 공통 로직은 유틸리티로 추출
- 테트로미노 정의는 한 곳에서만

### 3. KISS (Keep It Simple, Stupid)
- 필요한 것만 구현
- 과도한 일반화 피함

### 4. 테스트 가능성
- 각 계층을 독립적으로 테스트
- 의존성 주입 활용

### 5. 성능
- 불필요한 렌더링 최소화
- 효율적인 충돌 감지 알고리즘
- 메모리 효율적인 데이터 구조

---

## 확장 가능성

### 추가 가능한 기능

1. **멀티플레이**
   - 네트워크 통신 추가
   - 동기화 로직

2. **고급 시각 효과**
   - 라인 클리어 애니메이션
   - 파티클 효과
   - 사운드

3. **추가 게임 모드**
   - 샌드박스 모드
   - 챌린지 모드
   - 매라톤 모드

4. **모바일 지원**
   - 터치 입력 처리
   - 반응형 디자인
   - 가속도계 입력

5. **AI 플레이어**
   - 게임 상태 분석
   - 최적 이동 계산
   - 강화학습 적용

---

## 결론

이 아키텍처는:
- **명확한 계층 구분**으로 각 부분의 책임이 명확함
- **느슨한 결합**으로 변경과 확장이 용이함
- **높은 응집도**로 관련 기능들이 함께 정의됨
- **테스트 가능성**이 높아 품질 보증이 용이함

이러한 설계를 통해 견고하고 확장 가능한 테트리스 게임을 구현할 수 있습니다.
