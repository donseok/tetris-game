/**
 * 피스 - Current Falling Piece Manager
 *
 * 현재 떨어지고 있는 피스의 위치와 상태를 관리합니다.
 */

import { Piece as IPiece, TetriminoType, RotationState, Position } from '@models/types';
import { Tetromino } from './Tetromino';
import { Collision } from './Collision';
import { BoardState } from '@models/board-state';

/**
 * 현재 떨어지고 있는 피스를 관리하는 클래스
 * Manages the current falling piece
 */
export class Piece {
  private tetromino: Tetromino;
  private position: { x: number; y: number };

  /**
   * 피스를 초기화합니다
   * Initialize a piece at a position
   *
   * @param type - 테트로미노 타입
   * @param position - 시작 위치
   * @param rotation - 초기 회전 상태 (기본값: 0)
   */
  constructor(type: TetriminoType, position: Position, rotation: RotationState = 0) {
    this.tetromino = new Tetromino(type, rotation);
    this.position = { ...position };
  }

  /**
   * 피스를 인터페이스로 반환합니다
   * Get the piece as interface
   */
  public getInterface(): IPiece {
    return {
      type: this.tetromino.getType(),
      position: { ...this.position },
      rotation: this.tetromino.getRotation(),
      color: this.tetromino.getColor(),
    };
  }

  /**
   * 테트로미노 타입을 반환합니다
   * Get the tetromino type
   */
  public getType(): TetriminoType {
    return this.tetromino.getType();
  }

  /**
   * 위치를 반환합니다
   * Get the position
   */
  public getPosition(): Position {
    return { ...this.position };
  }

  /**
   * 회전 상태를 반환합니다
   * Get the rotation state
   */
  public getRotation(): RotationState {
    return this.tetromino.getRotation();
  }

  /**
   * 색상을 반환합니다
   * Get the color
   */
  public getColor(): string {
    return this.tetromino.getColor();
  }

  /**
   * 테트로미노를 반환합니다
   * Get the tetromino
   */
  public getTetromino(): Tetromino {
    return this.tetromino;
  }

  /**
   * 피스의 모든 블록의 절대 좌표를 반환합니다
   * Get all absolute block positions
   */
  public getAbsolutePositions(): ReadonlyArray<Position> {
    const piece: IPiece = this.getInterface();
    return Collision.getAbsolutePositions(piece);
  }

  /**
   * 좌측으로 이동합니다
   * Move left
   *
   * @param board - 게임 보드
   * @returns 이동 가능했으면 true
   */
  public moveLeft(board: BoardState): boolean {
    const piece = this.getInterface();
    if (Collision.canMoveLeft(piece, board)) {
      this.position.x--;
      return true;
    }
    return false;
  }

  /**
   * 우측으로 이동합니다
   * Move right
   *
   * @param board - 게임 보드
   * @returns 이동 가능했으면 true
   */
  public moveRight(board: BoardState): boolean {
    const piece = this.getInterface();
    if (Collision.canMoveRight(piece, board)) {
      this.position.x++;
      return true;
    }
    return false;
  }

  /**
   * 아래로 이동합니다 (소프트 드롭)
   * Move down (soft drop)
   *
   * @param board - 게임 보드
   * @returns 이동 가능했으면 true
   */
  public moveDown(board: BoardState): boolean {
    const piece = this.getInterface();
    if (Collision.canMoveDown(piece, board)) {
      this.position.y++;
      return true;
    }
    return false;
  }

  /**
   * 완전히 내려갑니다 (하드 드롭)
   * Move to the bottom (hard drop)
   *
   * @param board - 게임 보드
   * @returns 이동한 거리 (블록 단위)
   */
  public hardDrop(board: BoardState): number {
    const startY = this.position.y;

    while (this.moveDown(board)) {
      // 계속 내려감
    }

    return this.position.y - startY;
  }

  /**
   * 시계 방향으로 회전합니다
   * Rotate clockwise
   *
   * @param board - 게임 보드
   * @returns 회전 가능했으면 true
   */
  public rotateClockwise(board: BoardState): boolean {
    const newRotation = ((this.tetromino.getRotation() + 1) % 4) as RotationState;
    const testPiece: IPiece = {
      ...this.getInterface(),
      rotation: newRotation,
    };

    if (Collision.canPlace(testPiece, board)) {
      this.tetromino.rotateClockwise();
      return true;
    }

    // 벽 킥 시도 (Wall Kick)
    return this.tryWallKick(board, newRotation, true);
  }

  /**
   * 반시계 방향으로 회전합니다
   * Rotate counter-clockwise
   *
   * @param board - 게임 보드
   * @returns 회전 가능했으면 true
   */
  public rotateCounterClockwise(board: BoardState): boolean {
    const newRotation = ((this.tetromino.getRotation() + 3) % 4) as RotationState;
    const testPiece: IPiece = {
      ...this.getInterface(),
      rotation: newRotation,
    };

    if (Collision.canPlace(testPiece, board)) {
      this.tetromino.rotateCounterClockwise();
      return true;
    }

    // 벽 킥 시도 (Wall Kick)
    return this.tryWallKick(board, newRotation, false);
  }

  /**
   * 벽 킥을 시도합니다
   * Try wall kick to help rotation near walls
   *
   * @param board - 게임 보드
   * @param newRotation - 새로운 회전 상태
   * @param clockwise - 시계 방향 여부
   * @returns 회전 가능했으면 true
   */
  private tryWallKick(
    board: BoardState,
    newRotation: RotationState,
    clockwise: boolean
  ): boolean {
    // 간단한 벽 킥: 좌우로 2칸씩 시도
    const kickOffsets = clockwise ? [-2, -1, 1, 2] : [2, 1, -1, -2];

    for (const offset of kickOffsets) {
      const testPiece: IPiece = {
        type: this.getType(),
        position: { x: this.position.x + offset, y: this.position.y },
        rotation: newRotation,
        color: this.getColor(),
      };

      if (Collision.canPlace(testPiece, board)) {
        this.position.x += offset;
        if (clockwise) {
          this.tetromino.rotateClockwise();
        } else {
          this.tetromino.rotateCounterClockwise();
        }
        return true;
      }
    }

    return false;
  }

  /**
   * 피스가 바닥에 닿았는지 확인합니다
   * Check if the piece has reached the bottom
   *
   * @param board - 게임 보드
   * @returns 바닥이면 true
   */
  public isAtBottom(board: BoardState): boolean {
    const piece = this.getInterface();
    return Collision.isAtBottom(piece, board);
  }

  /**
   * 피스가 충돌하는지 확인합니다
   * Check if the piece collides with the board
   *
   * @param board - 게임 보드
   * @returns 충돌하면 true
   */
  public hasCollision(board: BoardState): boolean {
    const piece = this.getInterface();
    return Collision.checkCollision(piece, board);
  }

  /**
   * 피스가 게임 오버 충돌을 하는지 확인합니다
   * Check if the piece collides at spawn position
   *
   * @param board - 게임 보드
   * @returns 게임 오버면 true
   */
  public isGameOverCollision(board: BoardState): boolean {
    const piece = this.getInterface();
    return Collision.isGameOverCollision(piece, board);
  }

  /**
   * 피스를 지정된 위치로 이동합니다
   * Move the piece to a specific position
   *
   * @param position - 새로운 위치
   */
  public setPosition(position: Position): void {
    this.position = { ...position };
  }

  /**
   * 피스를 지정된 회전 상태로 설정합니다
   * Set the piece to a specific rotation
   *
   * @param rotation - 새로운 회전 상태
   */
  public setRotation(rotation: RotationState): void {
    this.tetromino.setRotation(rotation);
  }

  /**
   * 피스를 복제합니다
   * Clone this piece
   */
  public clone(): Piece {
    return new Piece(this.getType(), this.getPosition(), this.getRotation());
  }

  /**
   * 피스를 ASCII로 시각화합니다 (디버깅용)
   * Visualize piece as ASCII art with position
   */
  public toAscii(): string {
    const tetriminoAscii = this.tetromino.toAscii();
    return `Piece at (${this.position.x}, ${this.position.y}):\n${tetriminoAscii}`;
  }

  /**
   * 피스의 정보를 문자열로 반환합니다
   * Get string representation
   */
  public toString(): string {
    return `Piece(type=${this.getType()}, pos=(${this.position.x},${this.position.y}), rotation=${this.getRotation()})`;
  }
}
