/**
 * 충돌 감지 - Collision Detection
 *
 * 피스와 보드의 충돌을 감지하고 검증합니다.
 */

import { Position, Piece } from '@models/types';
import { BoardState } from '@models/board-state';
import { getTetriminoBlocks } from '@models/tetromino-data';
import { isPositionInBounds, isPositionEmpty } from '@utils/validators';

/**
 * 충돌 감지 클래스
 * Collision detection engine for tetris game
 */
export class Collision {
  /**
   * 피스의 모든 블록 위치를 절대 좌표로 변환합니다
   * Convert piece blocks to absolute board coordinates
   *
   * @param piece - 피스
   * @returns 절대 좌표 배열
   */
  private static getPieceAbsolutePositions(piece: Piece): ReadonlyArray<Position> {
    const blocks = getTetriminoBlocks(piece.type, piece.rotation);

    return blocks.map((block) => ({
      x: piece.position.x + block.x,
      y: piece.position.y + block.y,
    }));
  }

  /**
   * 피스와 보드의 충돌을 감지합니다
   * Check if a piece collides with the board
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 충돌하면 true
   */
  public static checkCollision(piece: Piece, board: BoardState): boolean {
    const positions = this.getPieceAbsolutePositions(piece);

    for (const position of positions) {
      // 보드 범위 체크
      if (!isPositionInBounds(position, board)) {
        return true;
      }

      // 채워진 셀 체크
      if (!isPositionEmpty(position, board)) {
        return true;
      }
    }

    return false;
  }

  /**
   * 피스가 보드를 벗어나는지 확인합니다
   * Check if a piece goes out of bounds
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 범위를 벗어나면 true
   */
  public static isOutOfBounds(piece: Piece, board: BoardState): boolean {
    const positions = this.getPieceAbsolutePositions(piece);

    return positions.some((pos) => {
      return pos.x < 0 || pos.x >= board.width || pos.y < 0 || pos.y >= board.height;
    });
  }

  /**
   * 피스와 채워진 셀이 충돌하는지 확인합니다
   * Check if a piece collides with filled cells (not out of bounds)
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 충돌하면 true
   */
  public static checkCellCollision(piece: Piece, board: BoardState): boolean {
    const positions = this.getPieceAbsolutePositions(piece);

    return positions.some((pos) => {
      // 범위 내의 위치만 확인
      if (isPositionInBounds(pos, board)) {
        return !isPositionEmpty(pos, board);
      }
      return false;
    });
  }

  /**
   * 피스가 특정 위치에 배치 가능한지 확인합니다
   * Check if a piece can be placed at a position
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 배치 가능하면 true
   */
  public static canPlace(piece: Piece, board: BoardState): boolean {
    return !this.checkCollision(piece, board);
  }

  /**
   * 피스를 왼쪽으로 이동할 수 있는지 확인합니다
   * Check if a piece can move left
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 이동 가능하면 true
   */
  public static canMoveLeft(piece: Piece, board: BoardState): boolean {
    const newPiece = {
      ...piece,
      position: {
        x: piece.position.x - 1,
        y: piece.position.y,
      },
    };

    return this.canPlace(newPiece, board);
  }

  /**
   * 피스를 오른쪽으로 이동할 수 있는지 확인합니다
   * Check if a piece can move right
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 이동 가능하면 true
   */
  public static canMoveRight(piece: Piece, board: BoardState): boolean {
    const newPiece = {
      ...piece,
      position: {
        x: piece.position.x + 1,
        y: piece.position.y,
      },
    };

    return this.canPlace(newPiece, board);
  }

  /**
   * 피스를 아래로 이동할 수 있는지 확인합니다
   * Check if a piece can move down
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 이동 가능하면 true
   */
  public static canMoveDown(piece: Piece, board: BoardState): boolean {
    const newPiece = {
      ...piece,
      position: {
        x: piece.position.x,
        y: piece.position.y + 1,
      },
    };

    return this.canPlace(newPiece, board);
  }

  /**
   * 피스를 회전할 수 있는지 확인합니다
   * Check if a piece can rotate
   *
   * @param piece - 확인할 피스
   * @param newRotation - 새로운 회전 상태
   * @param board - 게임 보드
   * @returns 회전 가능하면 true
   */
  public static canRotate(piece: Piece, newRotation: number, board: BoardState): boolean {
    const newPiece = {
      ...piece,
      rotation: newRotation % 4,
    };

    return this.canPlace(newPiece, board);
  }

  /**
   * 피스가 맨 아래에 도달했는지 확인합니다
   * Check if a piece has reached the bottom
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 맨 아래면 true
   */
  public static isAtBottom(piece: Piece, board: BoardState): boolean {
    return !this.canMoveDown(piece, board);
  }

  /**
   * 피스가 스폰 위치에서 충돌하는지 확인합니다 (게임 오버 조건)
   * Check if a piece collides at spawn position (game over condition)
   *
   * @param piece - 확인할 피스
   * @param board - 게임 보드
   * @returns 스폰 위치에서 충돌하면 true (게임 오버)
   */
  public static isGameOverCollision(piece: Piece, board: BoardState): boolean {
    return this.checkCellCollision(piece, board) && piece.position.y === 0;
  }

  /**
   * 피스의 모든 블록이 보드의 특정 행 아래에 있는지 확인합니다
   * Check if all blocks of a piece are below a certain row
   *
   * @param piece - 확인할 피스
   * @param rowY - 행 인덱스
   * @returns 모두 아래면 true
   */
  public static isAllBlocksBelow(piece: Piece, rowY: number): boolean {
    const positions = this.getPieceAbsolutePositions(piece);
    return positions.every((pos) => pos.y > rowY);
  }

  /**
   * 피스의 일부 블록이 특정 행과 교차하는지 확인합니다
   * Check if any block of a piece intersects with a specific row
   *
   * @param piece - 확인할 피스
   * @param rowY - 행 인덱스
   * @returns 교차하면 true
   */
  public static intersectsRow(piece: Piece, rowY: number): boolean {
    const positions = this.getPieceAbsolutePositions(piece);
    return positions.some((pos) => pos.y === rowY);
  }

  /**
   * 두 피스가 같은 위치를 차지하는지 확인합니다
   * Check if two pieces occupy the same space
   *
   * @param piece1 - 첫 번째 피스
   * @param piece2 - 두 번째 피스
   * @returns 겹치면 true
   */
  public static piecesOverlap(piece1: Piece, piece2: Piece): boolean {
    const positions1 = this.getPieceAbsolutePositions(piece1);
    const positions2 = this.getPieceAbsolutePositions(piece2);

    return positions1.some((pos1) =>
      positions2.some((pos2) => pos1.x === pos2.x && pos1.y === pos2.y)
    );
  }

  /**
   * 피스가 보드의 특정 영역에 있는지 확인합니다
   * Check if a piece is within a specific rectangular area
   *
   * @param piece - 확인할 피스
   * @param minX - 최소 x 좌표
   * @param minY - 최소 y 좌표
   * @param maxX - 최대 x 좌표
   * @param maxY - 최대 y 좌표
   * @returns 영역 내에 있으면 true
   */
  public static isInArea(
    piece: Piece,
    minX: number,
    minY: number,
    maxX: number,
    maxY: number
  ): boolean {
    const positions = this.getPieceAbsolutePositions(piece);
    return positions.some((pos) => pos.x >= minX && pos.x <= maxX && pos.y >= minY && pos.y <= maxY);
  }

  /**
   * 피스의 블록 위치들을 절대 좌표로 반환합니다 (외부 사용)
   * Get absolute positions of a piece's blocks (for external use)
   *
   * @param piece - 피스
   * @returns 절대 좌표 배열
   */
  public static getAbsolutePositions(piece: Piece): ReadonlyArray<Position> {
    return this.getPieceAbsolutePositions(piece);
  }
}
