/**
 * Rotation 시스템
 * 블록 회전 및 벽 킥 처리
 */

import { Piece as IPiece, TetriminoType, Position } from '@models/types';
import { BoardState } from '@models/board-state';

/**
 * Rotation 시스템
 * 블록의 회전과 벽 킥을 관리합니다.
 */
export class Rotation {
  /**
   * 회전 가능한지 확인합니다
   *
   * @param piece - 피스 인터페이스
   * @param board - 게임 보드 상태
   * @returns 회전 가능하면 true
   */
  static canRotate(piece: IPiece, board: BoardState): boolean {
    return this.isValidRotation(piece, board);
  }

  /**
   * 시계 방향 회전을 시도합니다 (벽 킥 포함)
   *
   * @param piece - 피스 인터페이스
   * @param board - 게임 보드 상태
   * @returns 회전된 피스, 불가능하면 null
   */
  static tryRotateClockwise(piece: IPiece, board: BoardState): IPiece | null {
    const newRotation = ((piece.rotation + 1) % 4) as 0 | 1 | 2 | 3;
    const testPiece: IPiece = {
      ...piece,
      rotation: newRotation,
    };

    // 직접 배치 가능한지 확인
    if (this.canPlace(testPiece, board)) {
      return testPiece;
    }

    // 벽 킥 시도
    return this.applyWallKick(testPiece, board);
  }

  /**
   * 반시계 방향 회전을 시도합니다 (벽 킥 포함)
   *
   * @param piece - 피스 인터페이스
   * @param board - 게임 보드 상태
   * @returns 회전된 피스, 불가능하면 null
   */
  static tryRotateCounterClockwise(piece: IPiece, board: BoardState): IPiece | null {
    const newRotation = ((piece.rotation + 3) % 4) as 0 | 1 | 2 | 3;
    const testPiece: IPiece = {
      ...piece,
      rotation: newRotation,
    };

    // 직접 배치 가능한지 확인
    if (this.canPlace(testPiece, board)) {
      return testPiece;
    }

    // 벽 킥 시도
    return this.applyWallKick(testPiece, board);
  }

  /**
   * 벽 킥을 적용합니다
   * 회전이 불가능할 때 위치를 조정하여 회전이 가능하게 합니다
   *
   * @param rotatedPiece - 회전된 피스
   * @param board - 게임 보드 상태
   * @returns 벽 킥된 피스, 불가능하면 null
   */
  static applyWallKick(rotatedPiece: IPiece, board: BoardState): IPiece | null {
    const offsets = this.getWallKickOffsets(rotatedPiece.type);

    // 각 오프셋을 시도
    for (const offset of offsets) {
      const kickedPiece: IPiece = {
        ...rotatedPiece,
        position: {
          x: rotatedPiece.position.x + offset.x,
          y: rotatedPiece.position.y + offset.y,
        },
      };

      if (this.canPlace(kickedPiece, board)) {
        return kickedPiece;
      }
    }

    return null;
  }

  /**
   * 피스를 배치할 수 있는지 확인합니다 (간단한 충돌 체크)
   *
   * @param piece - 피스 인터페이스
   * @param board - 게임 보드 상태
   * @returns 배치 가능하면 true
   */
  private static canPlace(piece: IPiece, board: BoardState): boolean {
    // 기본적인 경계 체크
    const pieceBlocks = this.getPieceBlocks(piece);

    for (const block of pieceBlocks) {
      const x = piece.position.x + block.x;
      const y = piece.position.y + block.y;

      // 보드 경계 체크
      if (x < 0 || x >= board.width || y < 0 || y >= board.height) {
        return false;
      }

      // 다른 블록과의 충돌 체크
      const cell = board.cells[y][x];
      if (y >= 0 && cell.filled) {
        return false;
      }
    }

    return true;
  }

  /**
   * 피스의 블록 상대 위치를 반환합니다
   *
   * @param piece - 피스 인터페이스
   * @returns 블록 상대 위치 배열
   */
  private static getPieceBlocks(piece: IPiece): Array<{ x: number; y: number }> {
    // 테트로미노 형태 정의
    const shapes: { [key: string]: Array<Array<{ x: number; y: number }>> } = {
      'I': [
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }],
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }],
      ],
      'O': [
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
      ],
      'T': [
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 1, y: 1 }],
        [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 2 }],
        [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 0, y: 2 }],
      ],
      'S': [
        [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 2 }],
        [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 2 }],
      ],
      'Z': [
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
        [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 0, y: 2 }],
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
        [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 0, y: 2 }],
      ],
      'J': [
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
        [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 }],
        [{ x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 2, y: 0 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }],
      ],
      'L': [
        [{ x: 2, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
        [{ x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 2 }],
        [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
        [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }],
      ],
    };

    const tetrominoShapes = shapes[piece.type];
    if (!tetrominoShapes) {
      return [];
    }

    return tetrominoShapes[piece.rotation];
  }

  /**
   * 테트로미노 타입의 회전 오프셋을 반환합니다
   *
   * @param type - 테트로미노 타입
   * @returns 회전 오프셋 배열
   */
  static getRotationOffsets(type: TetriminoType): Array<{ x: number; y: number }> {
    // SRS (Super Rotation System) 기반
    switch (type) {
      case 'I':
        return [
          { x: 0, y: 0 },
          { x: -1, y: 0 },
          { x: 1, y: 0 },
          { x: -2, y: 0 },
          { x: 2, y: 0 },
        ];
      case 'O':
        // O 피스는 회전이 필요 없음
        return [{ x: 0, y: 0 }];
      case 'T':
      case 'S':
      case 'Z':
      case 'J':
      case 'L':
        return [
          { x: 0, y: 0 },
          { x: -1, y: 0 },
          { x: 1, y: 0 },
          { x: 0, y: -1 },
        ];
      default:
        return [{ x: 0, y: 0 }];
    }
  }

  /**
   * 회전 후 새로운 위치를 계산합니다
   *
   * @param piece - 피스 인터페이스
   * @param offset - 오프셋
   * @returns 새로운 위치
   */
  static calculateNewPosition(piece: IPiece, offset: Position): Position {
    return {
      x: piece.position.x + offset.x,
      y: piece.position.y + offset.y,
    };
  }

  /**
   * 유효한 회전인지 확인합니다
   *
   * @param piece - 피스 인터페이스
   * @param board - 게임 보드 상태
   * @returns 유효하면 true
   */
  static isValidRotation(piece: IPiece, board: BoardState): boolean {
    const newRotation = ((piece.rotation + 1) % 4) as 0 | 1 | 2 | 3;
    const testPiece: IPiece = {
      ...piece,
      rotation: newRotation,
    };

    return this.canPlace(testPiece, board);
  }

  /**
   * 다음 회전 상태를 반환합니다
   *
   * @param currentRotation - 현재 회전 상태 (0-3)
   * @returns 다음 회전 상태 (0-3)
   */
  static getNextRotationState(currentRotation: number): number {
    return (currentRotation + 1) % 4;
  }

  /**
   * 이전 회전 상태를 반환합니다
   *
   * @param currentRotation - 현재 회전 상태 (0-3)
   * @returns 이전 회전 상태 (0-3)
   */
  static getPreviousRotationState(currentRotation: number): number {
    return (currentRotation - 1 + 4) % 4;
  }

  /**
   * 벽 킥 오프셋을 반환합니다
   * SRS (Super Rotation System) 기반
   *
   * @param type - 테트로미노 타입
   * @returns 벽 킥 오프셋 배열
   */
  static getWallKickOffsets(type: TetriminoType): Array<{ x: number; y: number }> {
    // 기본 SRS 벽 킥 테이블
    if (type === 'I') {
      return [
        { x: 0, y: 0 },
        { x: -1, y: 0 },
        { x: 1, y: 0 },
        { x: -2, y: 0 },
        { x: 2, y: 0 },
      ];
    }

    if (type === 'O') {
      // O 피스는 벽 킥이 필요 없음
      return [{ x: 0, y: 0 }];
    }

    // 다른 피스들 (T, S, Z, J, L)
    return [
      { x: 0, y: 0 },
      { x: -1, y: 0 },
      { x: 1, y: 0 },
      { x: -1, y: 1 },
      { x: 1, y: 1 },
    ];
  }

  /**
   * 회전 가능 범위를 확인합니다
   *
   * @param piece - 피스 인터페이스
   * @param board - 게임 보드 상태
   * @returns 회전 가능한 방향 (clockwise, counterClockwise, both, none)
   */
  static getAvailableRotations(
    piece: IPiece,
    board: BoardState,
  ): 'clockwise' | 'counterClockwise' | 'both' | 'none' {
    const canClockwise = this.tryRotateClockwise(piece, board) !== null;
    const canCounterClockwise = this.tryRotateCounterClockwise(piece, board) !== null;

    if (canClockwise && canCounterClockwise) {
      return 'both';
    }
    if (canClockwise) {
      return 'clockwise';
    }
    if (canCounterClockwise) {
      return 'counterClockwise';
    }
    return 'none';
  }

  /**
   * SRS 회전 테이블을 반환합니다
   * (학습/참고용)
   *
   * @returns SRS 회전 테이블
   */
  static getSRSRotationTable(): {
    [key: string]: number[][];
  } {
    return {
      'I-0': [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
      'I-1': [[0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 1, 0]],
      'I-2': [[0, 0, 0, 0], [0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0]],
      'I-3': [[0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0], [0, 1, 0, 0]],
      'O-0': [[1, 1], [1, 1]],
      'O-1': [[1, 1], [1, 1]],
      'O-2': [[1, 1], [1, 1]],
      'O-3': [[1, 1], [1, 1]],
      'T-0': [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
      'T-1': [[0, 1, 0], [0, 1, 1], [0, 1, 0]],
      'T-2': [[0, 0, 0], [1, 1, 1], [0, 1, 0]],
      'T-3': [[0, 1, 0], [1, 1, 0], [0, 1, 0]],
    };
  }
}
