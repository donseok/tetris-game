# 테트리스 게임 - API 명세

## 목차
1. [개요](#개요)
2. [핵심 클래스 API](#핵심-클래스-api)
3. [시스템 API](#시스템-api)
4. [모델 타입](#모델-타입)
5. [유틸리티 함수](#유틸리티-함수)
6. [사용 예시](#사용-예시)

---

## 개요

테트리스 게임 API는 다음과 같이 구성됩니다:
- **Core API**: 게임의 기본 로직 (Game, Board, Tetromino, Piece, Collision)
- **System API**: 게임 메커니즘 구현 (LineClearing, Scoring, Gravity, Rotation, Input)
- **Model Types**: 데이터 구조 정의
- **Utilities**: 헬퍼 함수

---

## 핵심 클래스 API

### Game Class

게임의 전체 생명주기를 관리하는 메인 클래스입니다.

#### Constructor
```typescript
constructor(
  width: number = 10,
  height: number = 20,
  renderer: Renderer,
  inputHandler: InputHandler
)
```

**파라미터**:
- `width`: 게임 보드 너비 (기본값: 10)
- `height`: 게임 보드 높이 (기본값: 20)
- `renderer`: 렌더링을 담당하는 Renderer 인스턴스
- `inputHandler`: 사용자 입력을 처리하는 InputHandler 인스턴스

#### 메서드

##### initialize()
```typescript
initialize(): void
```
게임 초기화. 보드, 상태, 블록을 초기화합니다.

**사용 예**:
```typescript
game.initialize()
```

---

##### start()
```typescript
start(): void
```
게임을 시작합니다. 게임 루프를 시작하고 상태를 PLAYING으로 변경합니다.

**사용 예**:
```typescript
game.start()
```

---

##### update(deltaTime: number)
```typescript
update(deltaTime: number): void
```
게임 상태를 업데이트합니다. 프레임마다 호출되어야 합니다.

**파라미터**:
- `deltaTime`: 마지막 업데이트 이후 경과 시간 (밀리초)

**내부 처리**:
1. 입력 처리
2. 중력 적용
3. 충돌 감지
4. 라인 클리어 확인
5. 게임 오버 확인

**사용 예**:
```typescript
let lastTime = Date.now()
function gameLoop() {
  const now = Date.now()
  const deltaTime = now - lastTime
  game.update(deltaTime)
  lastTime = now
  requestAnimationFrame(gameLoop)
}
gameLoop()
```

---

##### render()
```typescript
render(): void
```
게임 상태를 화면에 렌더링합니다.

**사용 예**:
```typescript
game.render()
```

---

##### pause()
```typescript
pause(): void
```
게임을 일시정지합니다. 상태를 PAUSED로 변경합니다.

---

##### resume()
```typescript
resume(): void
```
게임을 재개합니다. 상태를 PLAYING으로 변경합니다.

---

##### reset()
```typescript
reset(): void
```
게임을 초기 상태로 리셋합니다.

**효과**:
- 점수 초기화
- 라인 초기화
- 레벨 초기화
- 보드 초기화
- 다음 블록 생성

---

##### getState(): GameState
```typescript
getState(): GameState
```
현재 게임 상태를 반환합니다.

**반환값**:
```typescript
{
  status: 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER',
  score: number,
  lines: number,
  level: number,
  currentPiece: Piece | null,
  nextPiece: Tetromino,
  board: Board,
  startTime: number,
  pauseTime: number
}
```

---

##### isGameOver(): boolean
```typescript
isGameOver(): boolean
```
게임이 종료되었는지 확인합니다.

---

### Board Class

게임 보드의 상태를 관리하는 클래스입니다.

#### Constructor
```typescript
constructor(width: number, height: number)
```

**파라미터**:
- `width`: 보드의 너비
- `height`: 보드의 높이

---

#### 메서드

##### getCell(row: number, col: number): Cell
```typescript
getCell(row: number, col: number): Cell
```
지정된 위치의 셀을 반환합니다.

**파라미터**:
- `row`: 행 인덱스 (0 ~ height-1)
- `col`: 열 인덱스 (0 ~ width-1)

**반환값**:
```typescript
{
  occupied: boolean,
  tetriminoId: string | null,
  color: string | null
}
```

---

##### isCellOccupied(row: number, col: number): boolean
```typescript
isCellOccupied(row: number, col: number): boolean
```
지정된 위치가 점유되어 있는지 확인합니다.

---

##### placePiece(piece: Piece): Board
```typescript
placePiece(piece: Piece): Board
```
블록을 보드에 배치하고 새로운 Board 인스턴스를 반환합니다 (불변성).

**파라미터**:
- `piece`: 배치할 Piece 인스턴스

**반환값**: 새로운 Board 인스턴스

---

##### clearLines(): { newBoard: Board, clearedLines: number }
```typescript
clearLines(): { newBoard: Board, clearedLines: number }
```
완성된 라인을 제거합니다.

**반환값**:
- `newBoard`: 라인이 제거된 새로운 Board
- `clearedLines`: 제거된 라인의 개수

---

##### getCompletedLines(): number[]
```typescript
getCompletedLines(): number[]
```
완성된 라인의 인덱스 배열을 반환합니다.

**반환값**: 완성된 라인 인덱스 배열 (예: [18, 19])

---

##### isLineFull(row: number): boolean
```typescript
isLineFull(row: number): boolean
```
지정된 라인이 완성되었는지 확인합니다.

---

##### getGrid(): Cell[][]
```typescript
getGrid(): Cell[][]
```
전체 그리드를 반환합니다.

---

##### clone(): Board
```typescript
clone(): Board
```
Board의 깊은 복사본을 반환합니다.

---

##### isEmpty(): boolean
```typescript
isEmpty(): boolean
```
보드가 비어있는지 확인합니다.

---

### Tetromino Class

테트로미노 블록의 정의와 관리를 담당하는 클래스입니다.

#### Constructor
```typescript
constructor(id: string, color: string, rotations: boolean[][][])
```

**파라미터**:
- `id`: 테트로미노 ID ('I', 'O', 'T', 'S', 'Z', 'J', 'L')
- `color`: 블록의 색상 (16진수 형식: '#00f0f0')
- `rotations`: 4가지 회전 상태의 모양 배열

---

#### 정적 메서드

##### getTetromino(id: string): Tetromino
```typescript
static getTetromino(id: string): Tetromino
```
ID에 해당하는 Tetromino를 반환합니다.

**파라미터**:
- `id`: 테트로미노 ID

**사용 예**:
```typescript
const iTetromino = Tetromino.getTetromino('I')
```

---

##### getRandomTetromino(): Tetromino
```typescript
static getRandomTetromino(): Tetromino
```
무작위 Tetromino를 반환합니다.

---

#### 메서드

##### getShape(rotation?: number): boolean[][]
```typescript
getShape(rotation?: number): boolean[][]
```
현재 회전 상태의 모양을 반환합니다.

**파라미터**:
- `rotation`: 회전 상태 (0-3, 선택사항)

**반환값**: 모양을 나타내는 2D 부울 배열

**사용 예**:
```typescript
const shape = tetromino.getShape()
// [[true, true, true, true]] (I 블록의 기본 모양)
```

---

##### rotate(clockwise: boolean = true): Tetromino
```typescript
rotate(clockwise: boolean = true): Tetromino
```
새로운 회전 상태를 가진 Tetromino를 반환합니다.

**파라미터**:
- `clockwise`: 시계방향 회전 여부 (기본값: true)

**반환값**: 새로운 회전 상태의 Tetromino

---

##### getId(): string
```typescript
getId(): string
```
테트로미노의 ID를 반환합니다.

---

##### getColor(): string
```typescript
getColor(): string
```
테트로미노의 색상을 반환합니다.

---

### Piece Class

현재 보드에서 떨어지는 블록을 관리하는 클래스입니다.

#### Constructor
```typescript
constructor(
  tetromino: Tetromino,
  x: number = 0,
  y: number = 0,
  rotationState: number = 0
)
```

**파라미터**:
- `tetromino`: Tetromino 인스턴스
- `x`: 열 위치 (기본값: 0)
- `y`: 행 위치 (기본값: 0)
- `rotationState`: 회전 상태 (기본값: 0)

---

#### 메서드

##### moveLeft(): Piece
```typescript
moveLeft(): Piece
```
블록을 왼쪽으로 이동한 새로운 Piece를 반환합니다.

---

##### moveRight(): Piece
```typescript
moveRight(): Piece
```
블록을 오른쪽으로 이동한 새로운 Piece를 반환합니다.

---

##### moveDown(): Piece
```typescript
moveDown(): Piece
```
블록을 아래로 이동한 새로운 Piece를 반환합니다.

---

##### rotate(clockwise: boolean = true): Piece
```typescript
rotate(clockwise: boolean = true): Piece
```
블록을 회전한 새로운 Piece를 반환합니다.

---

##### getPosition(): { x: number, y: number }
```typescript
getPosition(): { x: number, y: number }
```
블록의 현재 위치를 반환합니다.

---

##### getAbsolutePosition(): Cell[]
```typescript
getAbsolutePosition(): Cell[]
```
블록의 모든 셀의 절대 위치를 반환합니다.

**반환값**:
```typescript
[
  { row: number, col: number },
  { row: number, col: number },
  { row: number, col: number },
  { row: number, col: number }
]
```

---

##### getTetromino(): Tetromino
```typescript
getTetromino(): Tetromino
```
이 Piece의 Tetromino를 반환합니다.

---

##### clone(): Piece
```typescript
clone(): Piece
```
Piece의 깊은 복사본을 반환합니다.

---

### Collision Class

충돌 감지 로직을 담당하는 클래스입니다.

#### 정적 메서드

##### canMove(piece: Piece, board: Board, direction: Direction): boolean
```typescript
static canMove(
  piece: Piece,
  board: Board,
  direction: Direction
): boolean
```
블록이 주어진 방향으로 이동 가능한지 확인합니다.

**파라미터**:
- `piece`: 확인할 Piece
- `board`: 현재 Board
- `direction`: 이동 방향 (LEFT, RIGHT, DOWN)

**반환값**: 이동 가능 여부

**사용 예**:
```typescript
if (Collision.canMove(piece, board, Direction.LEFT)) {
  piece = piece.moveLeft()
}
```

---

##### canRotate(piece: Piece, board: Board): boolean
```typescript
static canRotate(piece: Piece, board: Board): boolean
```
블록이 회전 가능한지 확인합니다 (벽 킥 고려).

---

##### isGameOver(piece: Piece, board: Board): boolean
```typescript
static isGameOver(piece: Piece, board: Board): boolean
```
새로운 블록이 스폰 위치에서 즉시 충돌하는지 확인합니다.

---

##### getCollisionPoints(piece: Piece, board: Board): Array<{row, col}>
```typescript
static getCollisionPoints(
  piece: Piece,
  board: Board
): Array<{ row: number, col: number }>
```
블록과 보드/경계 사이의 충돌 지점을 반환합니다.

---

## 시스템 API

### LineClearSystem

#### 정적 메서드

##### detectCompletedLines(board: Board): number[]
```typescript
static detectCompletedLines(board: Board): number[]
```
완성된 라인의 인덱스를 감지합니다.

---

##### clearLines(board: Board): { board: Board, count: number }
```typescript
static clearLines(board: Board): { board: Board, count: number }
```
완성된 라인을 제거하고 상단 라인들을 드롭합니다.

---

### ScoringSystem

#### 정적 메서드

##### calculateScore(linesClearedCount: number, level: number): number
```typescript
static calculateScore(
  linesClearedCount: number,
  level: number
): number
```
클리어된 라인 개수와 레벨에 따른 점수를 계산합니다.

**점수 계산 공식**:
- 1라인: 100점
- 2라인: 300점
- 3라인: 500점
- 4라인 (테트리스): 800점
- 최종점수 = 기본점수 × (1 + 레벨 × 0.1)

**사용 예**:
```typescript
const score = ScoringSystem.calculateScore(4, 1)
// 결과: 880점 (800 × 1.1)
```

---

##### calculateLevel(totalLines: number): number
```typescript
static calculateLevel(totalLines: number): number
```
총 클리어된 라인 개수에 따른 레벨을 계산합니다.

**레벨 계산**: `Math.floor(totalLines / 10) + 1`

---

### GravitySystem

#### 생성자
```typescript
constructor(startLevel: number = 1)
```

---

#### 메서드

##### getGravityInterval(level: number): number
```typescript
getGravityInterval(level: number): number
```
레벨에 따른 중력 간격(밀리초)을 반환합니다.

**공식**: `1000 / (0.8 ^ (level - 1))`

**예시**:
- 레벨 1: 1000ms
- 레벨 2: 800ms
- 레벨 10: 약 107ms

---

##### update(deltaTime: number): boolean
```typescript
update(deltaTime: number): boolean
```
중력을 업데이트하고 블록을 한 칸 내려야 하는지 여부를 반환합니다.

---

##### reset(level: number): void
```typescript
reset(level: number): void
```
중력 상태를 리셋합니다.

---

### RotationSystem

#### 정적 메서드

##### canRotate(piece: Piece, board: Board): boolean
```typescript
static canRotate(piece: Piece, board: Board): boolean
```
블록이 회전 가능한지 확인합니다 (벽 킥 포함).

---

##### getWallKickOffset(piece: Piece, board: Board): { x: number, y: number } | null
```typescript
static getWallKickOffset(
  piece: Piece,
  board: Board
): { x: number, y: number } | null
```
벽 킥이 필요한 경우 오프셋을 반환합니다.

---

### InputSystem

#### 생성자
```typescript
constructor()
```

---

#### 메서드

##### update(inputState: InputState): PlayerAction | null
```typescript
update(inputState: InputState): PlayerAction | null
```
입력 상태를 처리하고 플레이어 액션을 반환합니다.

**파라미터**:
```typescript
interface InputState {
  left: boolean
  right: boolean
  down: boolean
  hardDrop: boolean
  rotateLeft: boolean
  rotateRight: boolean
  pause: boolean
}
```

**반환값**:
```typescript
type PlayerAction =
  | 'moveLeft'
  | 'moveRight'
  | 'moveDown'
  | 'hardDrop'
  | 'rotateLeft'
  | 'rotateRight'
  | 'pause'
  | null
```

---

## 모델 타입

### GameState
```typescript
interface GameState {
  status: GameStatus
  score: number
  lines: number
  level: number
  currentPiece: Piece | null
  nextPiece: Tetromino
  board: Board
  startTime: number
  pauseTime: number
}

type GameStatus = 'IDLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER'
```

---

### Cell
```typescript
interface Cell {
  occupied: boolean
  tetriminoId: string | null
  color: string | null
}
```

---

### Position
```typescript
interface Position {
  x: number
  y: number
}
```

---

### Direction
```typescript
enum Direction {
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
  DOWN = 'DOWN'
}
```

---

## 유틸리티 함수

### Constants

```typescript
// 게임 설정
export const BOARD_WIDTH = 10
export const BOARD_HEIGHT = 20
export const CELL_SIZE = 20
export const SPAWN_Y = 0
export const SPAWN_X = 3

// 테트로미노 ID
export const TETROMINO_IDS = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'] as const

// 색상
export const TETROMINO_COLORS = {
  I: '#00f0f0',
  O: '#f0f000',
  T: '#a000f0',
  S: '#00f000',
  Z: '#f00000',
  J: '#0000f0',
  L: '#f0a000'
} as const
```

---

### Math Utilities

##### clamp(value: number, min: number, max: number): number
```typescript
export function clamp(
  value: number,
  min: number,
  max: number
): number
```
값을 주어진 범위 내로 제한합니다.

---

##### isInBounds(row: number, col: number, height: number, width: number): boolean
```typescript
export function isInBounds(
  row: number,
  col: number,
  height: number,
  width: number
): boolean
```
주어진 좌표가 범위 내에 있는지 확인합니다.

---

## 사용 예시

### 기본 게임 초기화

```typescript
import { Game } from './core/game'
import { CanvasRenderer } from './ui/canvas-renderer'
import { InputHandler } from './ui/input-handler'

// 렌더러와 입력 핸들러 생성
const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement
const renderer = new CanvasRenderer(canvas)
const inputHandler = new InputHandler()

// 게임 생성
const game = new Game(10, 20, renderer, inputHandler)

// 게임 초기화 및 시작
game.initialize()
game.start()

// 게임 루프
let lastTime = Date.now()
function gameLoop() {
  const now = Date.now()
  const deltaTime = now - lastTime

  game.update(deltaTime)
  game.render()

  lastTime = now
  requestAnimationFrame(gameLoop)
}
gameLoop()
```

---

### 게임 상태 조회

```typescript
const gameState = game.getState()
console.log(`점수: ${gameState.score}`)
console.log(`레벨: ${gameState.level}`)
console.log(`클리어된 라인: ${gameState.lines}`)
```

---

### 게임 제어

```typescript
// 게임 일시정지
game.pause()

// 게임 재개
game.resume()

// 게임 리셋
game.reset()
```

---

### 블록 테스트

```typescript
import { Tetromino } from './core/tetromino'
import { Piece } from './core/piece'
import { Collision } from './core/collision'

// I 블록 생성
const iTetromino = Tetromino.getTetromino('I')
const iPiece = new Piece(iTetromino, 4, 0)

// 블록 이동
const movedPiece = iPiece.moveRight()

// 충돌 감지
if (Collision.canMove(movedPiece, board, Direction.LEFT)) {
  console.log('왼쪽으로 이동 가능')
}
```

---

### 점수 계산

```typescript
import { ScoringSystem } from './systems/scoring'

// 4라인 클리어, 레벨 5
const score = ScoringSystem.calculateScore(4, 5)
console.log(`획득 점수: ${score}`)

// 새로운 레벨 계산
const newLevel = ScoringSystem.calculateLevel(45) // 50 라인 클리어
console.log(`새로운 레벨: ${newLevel}`) // 결과: 5
```

---

이 API 명세를 통해 테트리스 게임의 모든 주요 인터페이스를 이해할 수 있습니다.
