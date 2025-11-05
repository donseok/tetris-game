/**
 * 피스 테스트 픽스처
 * 다양한 피스 상태를 생성하는 팩토리 함수들
 */

import { Piece } from '@core/Piece';
import { Tetromino } from '@core/Tetromino';
import { TetriminoType, Position } from '@models/types';

/**
 * I형 피스 생성 (직선형)
 */
export function createIPiece(position?: Position): Piece {
  const tetromino = new Tetromino('I');
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * O형 피스 생성 (정사각형)
 */
export function createOPiece(position?: Position): Piece {
  const tetromino = new Tetromino('O');
  return new Piece(tetromino, position || { x: 4, y: 0 });
}

/**
 * T형 피스 생성 (T자)
 */
export function createTPiece(position?: Position): Piece {
  const tetromino = new Tetromino('T');
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * S형 피스 생성 (S자)
 */
export function createSPiece(position?: Position): Piece {
  const tetromino = new Tetromino('S');
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * Z형 피스 생성 (Z자)
 */
export function createZPiece(position?: Position): Piece {
  const tetromino = new Tetromino('Z');
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * J형 피스 생성 (J자)
 */
export function createJPiece(position?: Position): Piece {
  const tetromino = new Tetromino('J');
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * L형 피스 생성 (L자)
 */
export function createLPiece(position?: Position): Piece {
  const tetromino = new Tetromino('L');
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * 지정된 타입의 피스 생성
 */
export function createPiece(
  type: TetriminoType,
  position?: Position,
): Piece {
  const tetromino = new Tetromino(type);
  return new Piece(tetromino, position || { x: 3, y: 0 });
}

/**
 * 특정 위치에 있는 피스 생성
 */
export function createPieceAtPosition(
  type: TetriminoType,
  x: number,
  y: number,
): Piece {
  const tetromino = new Tetromino(type);
  return new Piece(tetromino, { x, y });
}

/**
 * 보드 중앙에 위치한 피스 생성
 */
export function createCenteredPiece(type: TetriminoType): Piece {
  const tetromino = new Tetromino(type);
  return new Piece(tetromino, { x: 4, y: 0 });
}

/**
 * 왼쪽 끝에 위치한 피스 생성
 */
export function createLeftAlignedPiece(type: TetriminoType): Piece {
  const tetromino = new Tetromino(type);
  return new Piece(tetromino, { x: 0, y: 0 });
}

/**
 * 오른쪽 끝에 위치한 피스 생성
 */
export function createRightAlignedPiece(type: TetriminoType): Piece {
  const tetromino = new Tetromino(type);
  return new Piece(tetromino, { x: 7, y: 0 });
}

/**
 * 회전된 상태의 피스 생성
 */
export function createRotatedPiece(
  type: TetriminoType,
  rotations: number,
): Piece {
  let piece = createPiece(type);

  for (let i = 0; i < rotations; i++) {
    const rotated = piece.rotateClockwise();
    if (rotated) {
      piece = rotated;
    } else {
      break;
    }
  }

  return piece;
}

/**
 * 모든 회전 상태의 피스 배열 생성
 */
export function createAllRotations(type: TetriminoType): Piece[] {
  const pieces: Piece[] = [];
  let current = createPiece(type);
  pieces.push(current);

  for (let i = 0; i < 3; i++) {
    const rotated = current.rotateClockwise();
    if (rotated) {
      pieces.push(rotated);
      current = rotated;
    }
  }

  return pieces;
}

/**
 * 모든 테트로미노 타입의 피스 생성
 */
export function createAllPieces(): Piece[] {
  const types: TetriminoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
  return types.map((type) => createPiece(type));
}

/**
 * 아래로 이동 가능한 거리 계산 (엣지 케이스 테스트용)
 */
export function calculateMaxFallDistance(piece: Piece): number {
  let distance = 0;
  let current = piece;

  while (true) {
    const next = current.moveDown();
    if (!next) break;
    current = next;
    distance++;
  }

  return distance;
}

/**
 * 왼쪽으로 이동 가능한 거리 계산
 */
export function calculateMaxLeftDistance(piece: Piece): number {
  let distance = 0;
  let current = piece;

  while (true) {
    const next = current.moveLeft();
    if (!next) break;
    current = next;
    distance++;
  }

  return distance;
}

/**
 * 오른쪽으로 이동 가능한 거리 계산
 */
export function calculateMaxRightDistance(piece: Piece): number {
  let distance = 0;
  let current = piece;

  while (true) {
    const next = current.moveRight();
    if (!next) break;
    current = next;
    distance++;
  }

  return distance;
}

/**
 * 피스 복제
 */
export function clonePiece(piece: Piece): Piece {
  const position = piece.getPosition();
  const type = piece.getTetromino().getType();
  return createPiece(type, { ...position });
}

/**
 * 두 피스가 같은 위치에 있는지 확인
 */
export function piecesHaveSamePosition(piece1: Piece, piece2: Piece): boolean {
  const pos1 = piece1.getPosition();
  const pos2 = piece2.getPosition();
  return pos1.x === pos2.x && pos1.y === pos2.y;
}

/**
 * 두 피스가 같은 타입인지 확인
 */
export function piecesHaveSameType(piece1: Piece, piece2: Piece): boolean {
  return piece1.getTetromino().getType() === piece2.getTetromino().getType();
}

/**
 * 두 피스가 같은 회전 상태인지 확인
 */
export function piecesHaveSameRotation(piece1: Piece, piece2: Piece): boolean {
  return (
    piece1.getTetromino().getRotation() ===
    piece2.getTetromino().getRotation()
  );
}

/**
 * 피스의 블록 개수 반환 (항상 4)
 */
export function getPieceBlockCount(piece: Piece): number {
  return piece.getTetromino().getBlocks().length;
}

/**
 * 피스의 바운딩 박스 계산
 */
export function getPieceBounds(piece: Piece): {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
} {
  const blocks = piece.getTetromino().getBlocks();
  const pos = piece.getPosition();

  const xCoords = blocks.map((b) => pos.x + b.x);
  const yCoords = blocks.map((b) => pos.y + b.y);

  return {
    minX: Math.min(...xCoords),
    maxX: Math.max(...xCoords),
    minY: Math.min(...yCoords),
    maxY: Math.max(...yCoords),
  };
}

/**
 * 피스의 너비 계산
 */
export function getPieceWidth(piece: Piece): number {
  const bounds = getPieceBounds(piece);
  return bounds.maxX - bounds.minX + 1;
}

/**
 * 피스의 높이 계산
 */
export function getPieceHeight(piece: Piece): number {
  const bounds = getPieceBounds(piece);
  return bounds.maxY - bounds.minY + 1;
}
