/**
 * 기본 타입 정의 - Basic Type Definitions
 *
 * 게임 전체에서 사용되는 기본 타입과 인터페이스를 정의합니다.
 */

/**
 * 좌표를 나타내는 인터페이스
 * Represents a position on the game board
 */
export interface Position {
  readonly x: number;
  readonly y: number;
}

/**
 * 보드 크기를 나타내는 인터페이스
 * Represents the dimensions of the game board
 */
export interface Dimensions {
  readonly width: number;
  readonly height: number;
}

/**
 * 게임 보드의 한 칸을 나타내는 인터페이스
 * Represents a single cell on the game board
 */
export interface Cell {
  readonly filled: boolean;
  readonly color?: string;
}

/**
 * 게임의 방향을 나타내는 열거형
 * Represents possible game directions
 */
export enum Direction {
  LEFT = 'left',
  RIGHT = 'right',
  DOWN = 'down',
  UP = 'up',
}

/**
 * 게임 상태를 나타내는 열거형
 * Represents the current state of the game
 */
export enum GameStatus {
  IDLE = 'idle',
  PLAYING = 'playing',
  PAUSED = 'paused',
  GAME_OVER = 'gameOver',
}

/**
 * 입력 이벤트를 나타내는 열거형
 * Represents possible input events
 */
export enum InputEvent {
  MOVE_LEFT = 'moveLeft',
  MOVE_RIGHT = 'moveRight',
  MOVE_DOWN = 'moveDown',
  HARD_DROP = 'hardDrop',
  ROTATE_CW = 'rotateCW',
  ROTATE_CCW = 'rotateCCW',
  PAUSE = 'pause',
  START = 'start',
  RESET = 'reset',
}

/**
 * 입력 타입을 나타내는 타입
 * Represents possible input types for the Input system
 */
export type InputType = 'LEFT' | 'RIGHT' | 'DOWN' | 'ROTATE_CW' | 'ROTATE_CCW' | 'HARD_DROP' | 'PAUSE';

/**
 * 테트로미노 타입을 나타내는 열거형
 * Represents the 7 possible tetromino types
 */
export enum TetriminoType {
  I = 'I',
  O = 'O',
  T = 'T',
  S = 'S',
  Z = 'Z',
  J = 'J',
  L = 'L',
}

/**
 * 회전 상태를 나타내는 열거형
 * Represents possible rotation states
 */
export enum RotationState {
  SPAWN = 0,
  CW_90 = 1,
  CW_180 = 2,
  CW_270 = 3,
}

/**
 * 테트로미노 블록의 형태를 나타내는 인터페이스
 * Represents the shape and properties of a tetromino block
 */
export interface TetriminoShape {
  readonly type: TetriminoType;
  readonly color: string;
  readonly blocks: ReadonlyArray<ReadonlyArray<Position>>;
}

/**
 * 현재 떨어지고 있는 피스를 나타내는 인터페이스
 * Represents the currently falling tetromino piece
 */
export interface Piece {
  readonly type: TetriminoType;
  readonly position: Position;
  readonly rotation: RotationState;
  readonly color: string;
}

/**
 * 다음 나올 피스 큐를 나타내는 인터페이스
 * Represents the queue of next pieces to appear
 */
export interface PieceQueue {
  readonly current: TetriminoType;
  readonly next: TetriminoType;
  readonly preview: TetriminoType;
}

/**
 * 게임 설정을 나타내는 인터페이스
 * Represents game configuration and settings
 */
export interface GameConfig {
  readonly boardWidth: number;
  readonly boardHeight: number;
  readonly initialGravityLevel: number;
  readonly linesClearBonus: number;
  readonly scoringFormula: 'classic' | 'extended';
}

/**
 * 게임 통계를 나타내는 인터페이스
 * Represents game statistics
 */
export interface GameStats {
  readonly score: number;
  readonly level: number;
  readonly linesCleared: number;
  readonly piecesPlaced: number;
  readonly startTime: number;
  readonly elapsedTime: number;
}

/**
 * 입력 상태를 나타내는 인터페이스
 * Represents the current input state
 */
export interface InputState {
  readonly moveLeft: boolean;
  readonly moveRight: boolean;
  readonly moveDown: boolean;
  readonly hardDrop: boolean;
  readonly rotateCW: boolean;
  readonly rotateCCW: boolean;
}

/**
 * 게임 렌더링 정보를 나타내는 인터페이스
 * Represents information needed for rendering
 */
export interface RenderData {
  readonly board: ReadonlyArray<ReadonlyArray<Cell>>;
  readonly currentPiece: Piece;
  readonly nextPiece: TetriminoType;
  readonly score: number;
  readonly level: number;
  readonly linesCleared: number;
  readonly gameStatus: GameStatus;
}

/**
 * 한 줄 클리어 정보를 나타내는 인터페이스
 * Represents information about a line clear event
 */
export interface LineClearEvent {
  readonly clearedLines: ReadonlyArray<number>;
  readonly pointsEarned: number;
  readonly levelUp: boolean;
}

/**
 * 게임 이벤트를 나타내는 인터페이스
 * Represents game events that occur during gameplay
 */
export interface GameEvent {
  readonly type: 'piecePlaced' | 'lineCleared' | 'levelUp' | 'gameOver';
  readonly data: Record<string, unknown>;
  readonly timestamp: number;
}
