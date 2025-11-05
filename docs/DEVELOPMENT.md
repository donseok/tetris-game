# 테트리스 게임 - 개발 가이드

## 목차
1. [개발 환경 설정](#개발-환경-설정)
2. [프로젝트 구조](#프로젝트-구조)
3. [코딩 컨벤션](#코딩-컨벤션)
4. [모듈 개발 가이드](#모듈-개발-가이드)
5. [테스트 작성 가이드](#테스트-작성-가이드)
6. [디버깅 팁](#디버깅-팁)
7. [성능 최적화](#성능-최적화)
8. [배포 가이드](#배포-가이드)

---

## 개발 환경 설정

### 필수 요구사항

#### 1. Node.js & npm
```bash
# Node.js 16+ 필요
node --version
npm --version
```

#### 2. TypeScript
```bash
# 전역 설치 (선택사항)
npm install -g typescript

# 프로젝트 설치
npm install --save-dev typescript
```

#### 3. 기타 개발 도구
- Visual Studio Code (추천 에디터)
- Git (버전 관리)
- 웹 브라우저 (Chrome, Firefox 등)

---

### 프로젝트 초기화

#### 1단계: 저장소 클론
```bash
git clone <repository-url>
cd tetris_prj
```

#### 2단계: 의존성 설치
```bash
npm install
```

#### 3단계: TypeScript 컴파일 설정 확인
```bash
npm run build
```

#### 4단계: 개발 서버 시작
```bash
npm run dev
```

---

### VS Code 권장 확장 프로그램

```
설정 > 확장 프로그램 에서 설치:

1. ESLint
   - 코드 품질 검사

2. Prettier
   - 코드 포맷팅

3. TypeScript Vue Plugin
   - 타입 지원

4. Jest
   - 테스트 실행 및 디버깅

5. Debugger for Chrome
   - 브라우저 디버깅
```

---

## 프로젝트 구조

### 디렉토리 상세 설명

```
tetris_prj/
├── src/
│   ├── core/              # 게임 핵심 로직
│   │   ├── game.ts        # Game 클래스 구현
│   │   ├── board.ts       # Board 클래스 구현
│   │   ├── tetromino.ts   # Tetromino 클래스 구현
│   │   ├── piece.ts       # Piece 클래스 구현
│   │   └── collision.ts   # Collision 클래스 구현
│   │
│   ├── systems/           # 게임 메커니즘
│   │   ├── line-clear.ts  # 라인 클리어 시스템
│   │   ├── scoring.ts     # 점수 계산
│   │   ├── gravity.ts     # 중력 및 속도
│   │   ├── rotation.ts    # 회전 시스템
│   │   └── input.ts       # 입력 처리
│   │
│   ├── models/            # 데이터 모델 및 타입
│   │   ├── game-state.ts  # 게임 상태 인터페이스
│   │   ├── board-state.ts # 보드 상태 인터페이스
│   │   ├── types.ts       # 공통 타입
│   │   └── tetromino-data.ts # 테트로미노 데이터
│   │
│   ├── ui/                # UI 계층
│   │   ├── renderer.ts    # 렌더러 인터페이스
│   │   ├── canvas-renderer.ts # Canvas 구현
│   │   ├── input-handler.ts   # 입력 처리기
│   │   └── display.ts     # 디스플레이 관리
│   │
│   ├── utils/             # 유틸리티
│   │   ├── constants.ts   # 상수 정의
│   │   ├── math.ts        # 수학 함수
│   │   └── validators.ts  # 검증 함수
│   │
│   └── index.ts           # 메인 진입점
│
├── tests/
│   ├── unit/              # 단위 테스트
│   │   ├── core/
│   │   │   ├── game.test.ts
│   │   │   ├── board.test.ts
│   │   │   ├── tetromino.test.ts
│   │   │   ├── piece.test.ts
│   │   │   └── collision.test.ts
│   │   │
│   │   ├── systems/
│   │   │   ├── line-clear.test.ts
│   │   │   ├── scoring.test.ts
│   │   │   ├── gravity.test.ts
│   │   │   ├── rotation.test.ts
│   │   │   └── input.test.ts
│   │   │
│   │   └── utils/
│   │       ├── constants.test.ts
│   │       ├── math.test.ts
│   │       └── validators.test.ts
│   │
│   ├── integration/       # 통합 테스트
│   │   └── game-flow.test.ts
│   │
│   └── fixtures/          # 테스트 데이터
│       └── game-states.ts
│
├── public/                # 정적 자산
│   ├── index.html
│   ├── styles.css
│   └── favicon.ico
│
├── scripts/               # 빌드 스크립트
│   ├── build.js
│   └── dev.js
│
├── docs/                  # 문서
│   ├── ARCHITECTURE.md    # 이 문서
│   ├── API.md
│   ├── GAME_RULES.md
│   └── DEVELOPMENT.md
│
├── package.json           # 프로젝트 메타데이터
├── tsconfig.json          # TypeScript 설정
├── .eslintrc.json         # ESLint 설정
├── jest.config.js         # Jest 설정
├── .gitignore             # Git 무시 파일
├── README.md              # 프로젝트 소개
└── LICENSE                # 라이선스
```

---

## 코딩 컨벤션

### TypeScript 스타일

#### 파일 이름
```
// PascalCase: 클래스나 타입
src/core/Game.ts         (X) 사용 금지
src/core/game.ts         (O) 사용 권장

// kebab-case: 일반 파일
src/systems/line-clear.ts    (O) 권장
src/systems/lineClear.ts     (X) 사용 금지

// camelCase: 함수나 변수
src/utils/math.ts        (O) 권장
```

---

#### 클래스 작성
```typescript
// ✓ 권장 방식
export class Game {
  private board: Board
  private currentPiece: Piece | null
  private score: number

  constructor(width: number, height: number) {
    this.board = new Board(width, height)
    this.score = 0
  }

  public initialize(): void {
    // 구현
  }

  private updateGameState(): void {
    // 구현
  }
}

// ✗ 지양할 방식
class Game {
  public board: Board  // 공개 프로퍼티 지양
  // ...
}
```

---

#### 인터페이스 정의
```typescript
// ✓ 권장
interface GameState {
  status: 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER'
  score: number
  level: number
}

// ✗ 지양 (type은 union이나 primitive에만)
type GameState = {
  status: string
  score: number
}
```

---

#### 상수 정의
```typescript
// ✓ 권장: UPPER_CASE
export const BOARD_WIDTH = 10
export const BOARD_HEIGHT = 20
export const SPAWN_X = 3
export const COLORS = {
  I: '#00f0f0',
  O: '#f0f000',
} as const

// ✗ 지양
const boardWidth = 10
let BOARD_WIDTH = 10
```

---

#### 함수 작성
```typescript
// ✓ 권장: 타입 명시
export function isInBounds(
  row: number,
  col: number,
  height: number,
  width: number
): boolean {
  return row >= 0 && row < height && col >= 0 && col < width
}

// ✗ 지양: any 타입
export function isInBounds(row, col, height, width): any {
  // ...
}
```

---

#### 에러 처리
```typescript
// ✓ 권장: 명확한 에러 처리
function placePiece(piece: Piece, board: Board): Board {
  if (!piece || !board) {
    throw new Error('Piece and board are required')
  }

  const newBoard = board.clone()
  // ... 구현
  return newBoard
}

// ✗ 지양: 에러 무시
function placePiece(piece: Piece, board: Board): Board {
  if (!piece) return board // 무시
  // ...
}
```

---

#### 주석 작성
```typescript
// ✓ 권장: 명확한 의도 표현
/**
 * 블록을 보드에 배치하고 새로운 보드 상태를 반환합니다.
 * @param piece - 배치할 블록
 * @param board - 현재 보드
 * @returns 블록이 배치된 새로운 보드
 * @throws Error 블록이 유효하지 않은 경우
 */
export function placePiece(piece: Piece, board: Board): Board {
  // ...
}

// ✗ 지양: 명백한 코드에 주석
const x = piece.x + 1 // x 증가시킴
```

---

### 커밋 메시지 컨벤션

```
형식: <type>: <subject>

타입:
  - feat: 새 기능 추가
  - fix: 버그 수정
  - refactor: 코드 리팩토링
  - test: 테스트 추가/수정
  - docs: 문서 수정
  - chore: 빌드/의존성 변경

예시:
  feat: 회전 시스템 구현 (SRS)
  fix: 벽 킥 충돌 감지 버그 수정
  test: Board 클래스 단위 테스트 추가
  docs: API 문서 업데이트
```

---

## 모듈 개발 가이드

### 새로운 시스템 추가하기

#### 1단계: 타입 정의
```typescript
// src/models/types.ts에 추가
export interface NewSystemState {
  property1: number
  property2: string
}
```

---

#### 2단계: 구현 파일 생성
```typescript
// src/systems/new-system.ts
export class NewSystem {
  private state: NewSystemState

  constructor() {
    this.state = {
      property1: 0,
      property2: 'initial'
    }
  }

  public update(): void {
    // 구현
  }

  public getState(): NewSystemState {
    return { ...this.state }
  }
}
```

---

#### 3단계: Game 클래스에 통합
```typescript
// src/core/game.ts
private newSystem: NewSystem

constructor(...) {
  // ...
  this.newSystem = new NewSystem()
}

update(deltaTime: number): void {
  // ...
  this.newSystem.update()
}
```

---

#### 4단계: 테스트 작성
```typescript
// tests/unit/systems/new-system.test.ts
describe('NewSystem', () => {
  let system: NewSystem

  beforeEach(() => {
    system = new NewSystem()
  })

  test('should initialize with default values', () => {
    const state = system.getState()
    expect(state.property1).toBe(0)
  })
})
```

---

### Board 클래스 확장하기

#### 현재 구조
```typescript
class Board {
  private grid: Cell[][]
  private width: number
  private height: number

  // 주요 메서드
  public isCellOccupied(row: number, col: number): boolean
  public placePiece(piece: Piece): Board
  public clearLines(): { board: Board, count: number }
}
```

---

#### 새로운 메서드 추가
```typescript
// src/core/board.ts에 추가
export class Board {
  // ... 기존 코드

  /**
   * 특정 영역의 높이를 계산합니다.
   */
  public getHeightAt(col: number): number {
    for (let row = 0; row < this.height; row++) {
      if (this.isCellOccupied(row, col)) {
        return this.height - row
      }
    }
    return 0
  }

  /**
   * 보드의 가장 높은 지점을 반환합니다.
   */
  public getMaxHeight(): number {
    let maxHeight = 0
    for (let col = 0; col < this.width; col++) {
      maxHeight = Math.max(maxHeight, this.getHeightAt(col))
    }
    return maxHeight
  }
}
```

---

### Game 클래스 확장하기

#### 게임 상태 추가
```typescript
interface GameState {
  status: GameStatus
  score: number
  lines: number
  level: number
  currentPiece: Piece | null
  nextPiece: Tetromino
  board: Board
  // 새로운 필드 추가
  combo: number  // 연쇄 클리어 카운트
  startTime: number
  pauseTime: number
}
```

---

#### 새로운 메서드 추가
```typescript
// 연쇄 클리어 보너스 계산
private calculateComboBonus(): number {
  if (this.state.combo === 0) return 0
  return this.state.combo * 50
}

// 연쇄 업데이트
private updateCombo(clearedLines: number): void {
  if (clearedLines > 0) {
    this.state.combo++
  } else {
    this.state.combo = 0
  }
}
```

---

## 테스트 작성 가이드

### 테스트 구조

#### Jest 설정 확인
```javascript
// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts'
  ]
}
```

---

### 단위 테스트 작성

#### Board 테스트 예시
```typescript
// tests/unit/core/board.test.ts
import { Board } from '../../../src/core/board'

describe('Board', () => {
  let board: Board

  beforeEach(() => {
    board = new Board(10, 20)
  })

  describe('initialization', () => {
    test('should create a board with correct dimensions', () => {
      expect(board.getWidth()).toBe(10)
      expect(board.getHeight()).toBe(20)
    })

    test('should have all cells empty initially', () => {
      expect(board.isEmpty()).toBe(true)
    })
  })

  describe('cell operations', () => {
    test('should correctly identify occupied cells', () => {
      expect(board.isCellOccupied(0, 0)).toBe(false)
    })

    test('should correctly identify out of bounds', () => {
      expect(board.isCellOccupied(-1, 0)).toBe(false)
      expect(board.isCellOccupied(20, 0)).toBe(false)
      expect(board.isCellOccupied(0, 10)).toBe(false)
    })
  })

  describe('line clearing', () => {
    test('should detect completed lines', () => {
      // 테스트 데이터 설정
      fillCompleteLine(board, 19)

      const completedLines = board.getCompletedLines()
      expect(completedLines).toContain(19)
    })

    test('should clear lines and drop above blocks', () => {
      // ... 테스트 로직
    })
  })
})
```

---

### 통합 테스트 작성

#### 게임 흐름 테스트
```typescript
// tests/integration/game-flow.test.ts
import { Game } from '../../../src/core/game'
import { MockRenderer } from '../fixtures/mock-renderer'

describe('Game Flow', () => {
  let game: Game

  beforeEach(() => {
    game = new Game(10, 20, new MockRenderer())
    game.initialize()
  })

  test('should complete a full game cycle', () => {
    game.start()

    // 게임 진행
    for (let i = 0; i < 100; i++) {
      game.update(100)
    }

    // 점수가 증가했는지 확인
    expect(game.getState().score).toBeGreaterThan(0)
  })

  test('should handle game over correctly', () => {
    game.start()

    // 게임을 끝낼 때까지 진행
    while (!game.isGameOver()) {
      game.update(1000)
    }

    // 게임 오버 상태 확인
    expect(game.getState().status).toBe('GAME_OVER')
  })
})
```

---

### 테스트 실행

```bash
# 모든 테스트 실행
npm test

# 특정 파일 테스트
npm test -- board.test.ts

# 커버리지 리포트 생성
npm test -- --coverage

# 감시 모드 (파일 변경 시 자동 실행)
npm test -- --watch
```

---

## 디버깅 팁

### VS Code 디버거 설정

#### launch.json 추가
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Jest Debug",
      "program": "${workspaceFolder}/node_modules/.bin/jest",
      "args": ["--runInBand", "--no-coverage"],
      "console": "integratedTerminal",
      "internalConsoleOptions": "neverOpen"
    },
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:8080",
      "webRoot": "${workspaceFolder}"
    }
  ]
}
```

---

### 콘솔 로깅

#### 효과적인 디버깅
```typescript
// ✓ 권장: 명확한 로깅
console.log('Board state:', {
  width: this.board.getWidth(),
  height: this.board.getHeight(),
  isEmpty: this.board.isEmpty()
})

// ✗ 지양: 불명확한 로깅
console.log('board')
console.log(this.board)
```

---

### 브라우저 개발자 도구

#### Chrome DevTools 활용
```
1. F12 또는 Ctrl+Shift+I 열기
2. Sources 탭에서 브레이크포인트 설정
3. Console에서 게임 상태 검사:
   - console.log(game.getState())
   - window.game = game (글로벌 접근)
```

---

## 성능 최적화

### 렌더링 최적화

#### 불필요한 렌더링 제거
```typescript
// ✗ 비효율적
update(deltaTime: number): void {
  this.updateLogic()
  this.renderer.render(this.board)  // 매 프레임
}

// ✓ 효율적
update(deltaTime: number): void {
  const stateChanged = this.updateLogic()
  if (stateChanged) {
    this.renderer.render(this.board)
  }
}
```

---

### 알고리즘 최적화

#### 충돌 감지 최적화
```typescript
// ✗ 비효율적: O(n²)
function checkCollision(piece: Piece, board: Board): boolean {
  const cells = piece.getAbsolutePosition()
  for (let i = 0; i < cells.length; i++) {
    for (let j = 0; j < board.getAllCells().length; j++) {
      if (cells[i].equals(board.getAllCells()[j])) {
        return true
      }
    }
  }
  return false
}

// ✓ 효율적: O(n)
function checkCollision(piece: Piece, board: Board): boolean {
  const cells = piece.getAbsolutePosition()
  for (const cell of cells) {
    if (board.isCellOccupied(cell.row, cell.col)) {
      return true
    }
  }
  return false
}
```

---

### 메모리 최적화

#### 객체 재할당 제거
```typescript
// ✗ 매 프레임 새 객체 생성
update(deltaTime: number): void {
  const newPiece = new Piece(this.currentPiece.tetromino, ...)
  this.currentPiece = newPiece
}

// ✓ 상태만 업데이트
update(deltaTime: number): void {
  if (this.canMove(Direction.DOWN)) {
    this.currentPiece.moveDown()
  }
}
```

---

## 배포 가이드

### 빌드 프로세스

#### 프로덕션 빌드
```bash
# TypeScript 컴파일
npm run build

# 결과: dist/ 디렉토리에 컴파일된 JavaScript
```

---

#### 번들 최적화
```json
{
  "scripts": {
    "build": "tsc",
    "build:prod": "tsc && webpack --mode production",
    "build:analyze": "webpack-bundle-analyzer dist/stats.json"
  }
}
```

---

### 배포 체크리스트

- [ ] 모든 테스트 통과 (`npm test`)
- [ ] 타입 에러 없음 (`npm run type-check`)
- [ ] 린트 에러 없음 (`npm run lint`)
- [ ] 번들 크기 확인 (`npm run build:analyze`)
- [ ] 성능 테스트 완료
- [ ] 크로스 브라우저 테스트 완료
- [ ] 문서 업데이트 완료
- [ ] 버전 번호 업데이트 (package.json)
- [ ] 변경 로그 작성
- [ ] 깃 태그 생성

---

### 배포 절차

```bash
# 1. 최종 테스트
npm test

# 2. 빌드
npm run build

# 3. 버전 업데이트
npm version patch  # 0.0.1 → 0.0.2
# npm version minor  # 0.0.1 → 0.1.0
# npm version major  # 0.0.1 → 1.0.0

# 4. 커밋 및 푸시
git push
git push --tags

# 5. 배포 (선택적: NPM에 발행)
npm publish
```

---

### 환경 변수

#### .env 파일 생성
```
NODE_ENV=production
LOG_LEVEL=error
DEBUG=false
```

---

## 문제 해결

### 일반적인 문제들

#### 1. TypeScript 컴파일 에러
```bash
# 캐시 초기화
rm -rf node_modules dist
npm install
npm run build
```

---

#### 2. 테스트 실패
```bash
# 최신 의존성으로 업데이트
npm update

# 테스트 재실행 (상세 로그)
npm test -- --verbose
```

---

#### 3. 렌더링 문제
```javascript
// Console에서 검사
game.getState()  // 게임 상태 확인
game.getState().board.isEmpty()  // 보드 상태 확인
```

---

이 개발 가이드를 따르면 테트리스 게임을 안정적이고 효율적으로 개발할 수 있습니다.
