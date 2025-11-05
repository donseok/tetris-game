/**
 * 테트로미노 데이터 - Tetromino Data Definitions
 *
 * 게임에서 사용되는 7가지 테트로미노 블록의 형태와 색상을 정의합니다.
 */

import { TetriminoType, TetriminoShape, Position, RotationState } from './types';

/**
 * I 테트로미노 (파란 막대)
 * Shape:
 * [X][X][X][X]
 */
const I_TETROMINO: TetriminoShape = {
  type: TetriminoType.I,
  color: '#00f0f0',
  blocks: [
    // Spawn (0°)
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 3, y: 1 },
    ],
    // 90°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 1, y: 3 },
    ],
    // 180°
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 3, y: 1 },
    ],
    // 270°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 1, y: 3 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * O 테트로미노 (노란 정사각형)
 * Shape:
 * [X][X]
 * [X][X]
 */
const O_TETROMINO: TetriminoShape = {
  type: TetriminoType.O,
  color: '#f0f000',
  blocks: [
    // Spawn (0°)
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    // 90° (동일)
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    // 180° (동일)
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    // 270° (동일)
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * T 테트로미노 (자주색 T자)
 * Shape:
 *   [X]
 * [X][X][X]
 */
const T_TETROMINO: TetriminoShape = {
  type: TetriminoType.T,
  color: '#a000f0',
  blocks: [
    // Spawn (0°)
    [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
    ],
    // 90°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 },
    ],
    // 180°
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 },
    ],
    // 270°
    [
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * S 테트로미노 (초록색 S자)
 * Shape:
 *   [X][X]
 * [X][X]
 */
const S_TETROMINO: TetriminoShape = {
  type: TetriminoType.S,
  color: '#00f000',
  blocks: [
    // Spawn (0°)
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    // 90°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 2 },
    ],
    // 180°
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
    ],
    // 270°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 2 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * Z 테트로미노 (빨간색 Z자)
 * Shape:
 * [X][X]
 *   [X][X]
 */
const Z_TETROMINO: TetriminoShape = {
  type: TetriminoType.Z,
  color: '#f00000',
  blocks: [
    // Spawn (0°)
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
    ],
    // 90°
    [
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 },
    ],
    // 180°
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
    ],
    // 270°
    [
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 2 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * J 테트로미노 (파란색 J자)
 * Shape:
 * [X]
 * [X][X][X]
 */
const J_TETROMINO: TetriminoShape = {
  type: TetriminoType.J,
  color: '#0000f0',
  blocks: [
    // Spawn (0°)
    [
      { x: 0, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
    ],
    // 90°
    [
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
    ],
    // 180°
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 0 },
    ],
    // 270°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 2 },
      { x: 1, y: 2 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * L 테트로미노 (주황색 L자)
 * Shape:
 *     [X]
 * [X][X][X]
 */
const L_TETROMINO: TetriminoShape = {
  type: TetriminoType.L,
  color: '#f0a000',
  blocks: [
    // Spawn (0°)
    [
      { x: 2, y: 0 },
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
    ],
    // 90°
    [
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
      { x: 2, y: 2 },
    ],
    // 180°
    [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 0, y: 2 },
    ],
    // 270°
    [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: 2 },
    ],
  ] as ReadonlyArray<ReadonlyArray<Position>>,
};

/**
 * 모든 테트로미노 형태를 저장하는 맵
 * Map of all tetromino shapes by type
 */
export const TETROMINO_SHAPES: Readonly<Record<TetriminoType, TetriminoShape>> = {
  [TetriminoType.I]: I_TETROMINO,
  [TetriminoType.O]: O_TETROMINO,
  [TetriminoType.T]: T_TETROMINO,
  [TetriminoType.S]: S_TETROMINO,
  [TetriminoType.Z]: Z_TETROMINO,
  [TetriminoType.J]: J_TETROMINO,
  [TetriminoType.L]: L_TETROMINO,
};

/**
 * 특정 테트로미노의 형태를 가져옵니다
 * Get the shape of a specific tetromino type
 *
 * @param type - 테트로미노 타입
 * @returns 테트로미노 형태
 */
export function getTetriminoShape(type: TetriminoType): TetriminoShape {
  return TETROMINO_SHAPES[type];
}

/**
 * 특정 테트로미노의 특정 회전 상태에서의 블록 위치를 가져옵니다
 * Get the block positions for a specific tetromino at a specific rotation
 *
 * @param type - 테트로미노 타입
 * @param rotation - 회전 상태 (0-3)
 * @returns 블록 위치 배열
 */
export function getTetriminoBlocks(
  type: TetriminoType,
  rotation: RotationState
): ReadonlyArray<Position> {
  const shape = getTetriminoShape(type);
  return shape.blocks[rotation % 4];
}

/**
 * 특정 테트로미노의 색상을 가져옵니다
 * Get the color of a specific tetromino type
 *
 * @param type - 테트로미노 타입
 * @returns 색상 (16진수 형식)
 */
export function getTetriminoColor(type: TetriminoType): string {
  return getTetriminoShape(type).color;
}
