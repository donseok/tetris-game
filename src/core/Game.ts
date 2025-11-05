/**
 * 게임 컨트롤러 - Game Controller
 *
 * 전체 게임의 상태와 로직을 관리합니다.
 */

import {
  GameStatus,
  InputEvent,
  RenderData,
  GameEvent,
} from '@models/types';
import {
  GameState,
  initializeGameState,
  updateGameState,
  updateGameStats,
  updateCurrentPiece,
  advancePieceQueue,
  getLinesForNextLevel,
  calculateScore,
  isPlaying,
} from '@models/game-state';
import { Board } from './Board';
import { Piece } from './Piece';
import {
  GRAVITY_BASE_SPEED,
  GRAVITY_MIN_SPEED,
  GRAVITY_LEVEL_MULTIPLIER,
  PIECE_LOCK_DELAY,
  DEFAULT_GAME_CONFIG,
} from '@utils/constants';

/**
 * 게임 컨트롤러
 * Main game controller managing game state and logic
 */
export class Game {
  private gameState: GameState;
  private board: Board;
  private currentPiece: Piece | null = null;
  private lastGravityTime: number = 0;
  private lockDownTime: number | null = null;
  private eventHistory: GameEvent[] = [];

  /**
   * 게임을 초기화합니다
   * Initialize the game
   *
   * @param boardWidth - 보드 너비
   * @param boardHeight - 보드 높이
   */
  constructor(boardWidth: number = 10, boardHeight: number = 20) {
    this.board = new Board(boardWidth, boardHeight);

    const config = {
      ...DEFAULT_GAME_CONFIG,
      boardWidth,
      boardHeight,
    };

    this.gameState = initializeGameState(this.board.getState(), config);
    this.spawnNewPiece();
    this.lastGravityTime = Date.now();
  }

  /**
   * 새로운 피스를 스폰합니다
   * Spawn a new piece
   */
  private spawnNewPiece(): void {
    if (this.currentPiece === null) {
      // 첫 번째 피스 생성
      this.currentPiece = new Piece(
        this.gameState.pieceQueue.current,
        {
          x: Math.floor((this.gameState.config.boardWidth - 2) / 2),
          y: 0,
        }
      );

      // 게임 오버 확인
      if (this.currentPiece.isGameOverCollision(this.board.getState())) {
        this.endGame();
      }
    } else {
      // 다음 피스로 이동
      const newPieceType = this.gameState.pieceQueue.next;
      this.currentPiece = new Piece(
        newPieceType,
        {
          x: Math.floor((this.gameState.config.boardWidth - 2) / 2),
          y: 0,
        }
      );

      // 다음 피스 큐 업데이트
      this.gameState = advancePieceQueue(this.gameState, newPieceType);

      // 게임 오버 확인
      if (this.currentPiece.isGameOverCollision(this.board.getState())) {
        this.endGame();
      }

      // 통계 업데이트
      this.gameState = updateGameStats(this.gameState, {
        piecesPlaced: this.gameState.stats.piecesPlaced + 1,
      });
    }

    this.lockDownTime = null;
  }

  /**
   * 게임을 시작합니다
   * Start the game
   */
  public start(): void {
    if (this.gameState.status === GameStatus.IDLE) {
      this.gameState = updateGameState(this.gameState, {
        status: GameStatus.PLAYING,
      });
      this.lastGravityTime = Date.now();
    }
  }

  /**
   * 게임을 일시 정지합니다
   * Pause the game
   */
  public pause(): void {
    if (this.gameState.status === GameStatus.PLAYING) {
      this.gameState = updateGameState(this.gameState, {
        status: GameStatus.PAUSED,
      });
    }
  }

  /**
   * 게임을 재개합니다
   * Resume the game
   */
  public resume(): void {
    if (this.gameState.status === GameStatus.PAUSED) {
      this.gameState = updateGameState(this.gameState, {
        status: GameStatus.PLAYING,
      });
      this.lastGravityTime = Date.now();
    }
  }

  /**
   * 게임을 종료합니다
   * End the game
   */
  private endGame(): void {
    this.gameState = updateGameState(this.gameState, {
      status: GameStatus.GAME_OVER,
    });
    this.currentPiece = null;
  }

  /**
   * 게임을 리셋합니다
   * Reset the game
   */
  public reset(): void {
    this.board.reset();
    const config = this.gameState.config;
    this.gameState = initializeGameState(this.board.getState(), config);
    this.currentPiece = null;
    this.lockDownTime = null;
    this.eventHistory = [];
    this.lastGravityTime = Date.now();
    this.spawnNewPiece();
  }

  /**
   * 입력을 처리합니다
   * Handle input event
   *
   * @param event - 입력 이벤트
   */
  public handleInput(event: InputEvent): void {
    if (!isPlaying(this.gameState)) {
      // 게임 상태에 따른 특수 입력 처리
      if (this.gameState.status === GameStatus.IDLE && event === InputEvent.START) {
        this.start();
        return;
      }

      if (this.gameState.status === GameStatus.GAME_OVER && event === InputEvent.RESET) {
        this.reset();
        return;
      }

      if (event === InputEvent.PAUSE) {
        if (this.gameState.status === GameStatus.PAUSED) {
          this.resume();
        }
      }

      return;
    }

    // 플레이 중인 경우
    if (event === InputEvent.PAUSE) {
      this.pause();
      return;
    }

    // 피스 조작
    if (this.currentPiece === null) {
      return;
    }

    switch (event) {
      case InputEvent.MOVE_LEFT:
        this.currentPiece.moveLeft(this.board.getState());
        this.resetLockDownTimer();
        break;

      case InputEvent.MOVE_RIGHT:
        this.currentPiece.moveRight(this.board.getState());
        this.resetLockDownTimer();
        break;

      case InputEvent.MOVE_DOWN:
        if (this.currentPiece.moveDown(this.board.getState())) {
          this.gameState = updateGameStats(this.gameState, {
            score: this.gameState.stats.score + 1,
          });
        }
        this.resetLockDownTimer();
        break;

      case InputEvent.HARD_DROP:
        const distanceFallen = this.currentPiece.hardDrop(this.board.getState());
        this.gameState = updateGameStats(this.gameState, {
          score: this.gameState.stats.score + distanceFallen * 2,
        });
        this.lockDownTime = 0; // 즉시 lock down
        break;

      case InputEvent.ROTATE_CW:
        this.currentPiece.rotateClockwise(this.board.getState());
        this.resetLockDownTimer();
        break;

      case InputEvent.ROTATE_CCW:
        this.currentPiece.rotateCounterClockwise(this.board.getState());
        this.resetLockDownTimer();
        break;
    }

    // 게임 상태 업데이트
    this.gameState = updateCurrentPiece(this.gameState, this.currentPiece.getInterface());
  }

  /**
   * Lock down 타이머를 리셋합니다
   * Reset lock down timer
   */
  private resetLockDownTimer(): void {
    if (this.currentPiece && this.currentPiece.isAtBottom(this.board.getState())) {
      this.lockDownTime = Date.now();
    } else {
      this.lockDownTime = null;
    }
  }

  /**
   * 게임을 업데이트합니다 (게임 루프에서 호출)
   * Update game state (called from game loop)
   *
   * @param _deltaTime - 경과 시간 (밀리초)
   */
  public update(_deltaTime: number): void {
    if (!isPlaying(this.gameState)) {
      return;
    }

    if (this.currentPiece === null) {
      this.spawnNewPiece();
      return;
    }

    const currentTime = Date.now();

    // 중력 적용
    const gravitySpeed = this.calculateGravitySpeed();
    if (currentTime - this.lastGravityTime >= gravitySpeed) {
      if (this.currentPiece.moveDown(this.board.getState())) {
        this.lockDownTime = null;
      } else {
        // 바닥에 닿았음
        if (this.lockDownTime === null) {
          this.lockDownTime = currentTime;
        }

        // Lock down 시간 확인
        if (currentTime - this.lockDownTime >= PIECE_LOCK_DELAY) {
          this.lockDownPiece();
        }
      }

      this.lastGravityTime = currentTime;
    }

    // 게임 상태 업데이트
    if (this.currentPiece) {
      this.gameState = updateCurrentPiece(this.gameState, this.currentPiece.getInterface());
    }
  }

  /**
   * 중력 속도를 계산합니다
   * Calculate gravity speed based on level
   */
  private calculateGravitySpeed(): number {
    const baseSpeed = GRAVITY_BASE_SPEED;
    const speedFactor = Math.pow(GRAVITY_LEVEL_MULTIPLIER, this.gameState.stats.level - 1);
    return Math.max(GRAVITY_MIN_SPEED, Math.floor(baseSpeed * speedFactor));
  }

  /**
   * 피스를 고정시키고 다음 피스를 스폰합니다
   * Lock down current piece and spawn next one
   */
  private lockDownPiece(): void {
    if (this.currentPiece === null) {
      return;
    }

    // 보드에 배치
    this.board.placePiece(this.currentPiece);
    this.gameState = updateGameState(this.gameState, {
      board: this.board.getState(),
    });

    // 완전한 행 제거
    const clearedRows = this.board.clearCompleteRows();
    if (clearedRows.length > 0) {
      this.handleLineClears(clearedRows);
    }

    // 다음 피스 스폰
    this.spawnNewPiece();
  }

  /**
   * 라인 클리어를 처리합니다
   * Handle line clear event
   */
  private handleLineClears(clearedRows: ReadonlyArray<number>): void {
    const lineCount = clearedRows.length;

    // 점수 계산
    const pointsEarned = calculateScore(
      lineCount,
      this.gameState.stats.level,
      this.gameState.config.scoringFormula
    );

    // 통계 업데이트
    let newLevel = this.gameState.stats.level;
    const totalLines = this.gameState.stats.linesCleared + lineCount;
    const linesForNextLevel = getLinesForNextLevel(newLevel);

    if (totalLines >= linesForNextLevel) {
      newLevel++;
    }

    this.gameState = updateGameStats(this.gameState, {
      score: this.gameState.stats.score + pointsEarned,
      linesCleared: totalLines,
      level: Math.min(newLevel, 30), // 최대 레벨 30
    });

    // 보드 상태 업데이트
    this.gameState = updateGameState(this.gameState, {
      board: this.board.getState(),
    });

    // 이벤트 기록
    this.recordEvent({
      type: 'lineCleared',
      data: {
        clearedLines: clearedRows,
        pointsEarned,
        levelUp: newLevel > this.gameState.stats.level,
      },
      timestamp: Date.now(),
    });
  }

  /**
   * 게임 이벤트를 기록합니다
   * Record a game event
   */
  private recordEvent(event: GameEvent): void {
    this.eventHistory.push(event);

    // 최근 1000개만 유지
    if (this.eventHistory.length > 1000) {
      this.eventHistory.shift();
    }
  }

  /**
   * 현재 게임 상태를 반환합니다
   * Get current game state
   */
  public getGameState(): GameState {
    return this.gameState;
  }

  /**
   * 렌더링을 위한 데이터를 반환합니다
   * Get data for rendering
   */
  public getRenderData(): RenderData {
    return {
      board: this.board.getState().cells,
      currentPiece: this.currentPiece ? this.currentPiece.getInterface() : this.gameState.currentPiece,
      nextPiece: this.gameState.pieceQueue.next,
      score: this.gameState.stats.score,
      level: this.gameState.stats.level,
      linesCleared: this.gameState.stats.linesCleared,
      gameStatus: this.gameState.status,
    };
  }

  /**
   * 게임 이벤트 히스토리를 반환합니다
   * Get event history
   */
  public getEventHistory(): ReadonlyArray<GameEvent> {
    return this.eventHistory;
  }

  /**
   * 게임을 ASCII로 시각화합니다 (디버깅용)
   * Visualize game as ASCII art
   */
  public toAscii(): string {
    const boardAscii = this.board.toAscii(this.currentPiece ?? undefined);
    const statsLine = `Score: ${this.gameState.stats.score} | Level: ${this.gameState.stats.level} | Lines: ${this.gameState.stats.linesCleared}`;

    return `${boardAscii}\n${statsLine}`;
  }

  /**
   * 게임의 정보를 문자열로 반환합니다
   * Get string representation
   */
  public toString(): string {
    return `Game(status=${this.gameState.status}, score=${this.gameState.stats.score}, level=${this.gameState.stats.level})`;
  }
}
