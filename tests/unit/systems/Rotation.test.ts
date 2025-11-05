/**
 * Systems 계층 - Rotation.test.ts 테스트
 * 회전 시스템의 단위 테스트
 */

import { Rotation } from '@systems/Rotation';
import { Piece, TetriminoType } from '@models/types';
import { createEmptyBoard } from '@models/board-state';

describe('Rotation 시스템', () => {
  const createTestPiece = (type: TetriminoType): Piece => ({
    type,
    position: { x: 4, y: 0 },
    rotation: 0,
    color: '#FF0000',
  });

  describe('canRotate()', () => {
    test('빈 보드에서는 회전 가능해야 함', () => {
      const board = createEmptyBoard(10, 20);
      const piece = createTestPiece(TetriminoType.T);

      expect(Rotation.canRotate(piece, board)).toBe(true);
    });

    test('O 피스는 항상 회전 가능 (변화 없음)', () => {
      const board = createEmptyBoard(10, 20);
      const piece = createTestPiece(TetriminoType.O);

      expect(Rotation.canRotate(piece, board)).toBe(true);
    });
  });

  describe('tryRotateClockwise()', () => {
    test('시계 방향으로 회전해야 함', () => {
      const board = createEmptyBoard(10, 20);
      const piece = createTestPiece(TetriminoType.T);

      const rotated = Rotation.tryRotateClockwise(piece, board);

      expect(rotated).toBeDefined();
      if (rotated) {
        expect(rotated.rotation).toBe(1);
      }
    });

    test('회전 후 다른 피스가 반환되어야 함', () => {
      const board = createEmptyBoard(10, 20);
      const piece = createTestPiece(TetriminoType.I);

      const rotated = Rotation.tryRotateClockwise(piece, board);

      expect(rotated).not.toBe(piece);
      expect(rotated?.type).toBe(TetriminoType.I);
    });
  });

  describe('tryRotateCounterClockwise()', () => {
    test('반시계 방향으로 회전해야 함', () => {
      const board = createEmptyBoard(10, 20);
      const piece: Piece = {
        ...createTestPiece(TetriminoType.T),
        rotation: 1,
      };

      const rotated = Rotation.tryRotateCounterClockwise(piece, board);

      expect(rotated).toBeDefined();
      if (rotated) {
        expect(rotated.rotation).toBe(0);
      }
    });
  });

  describe('getRotationOffsets()', () => {
    test('I 피스의 회전 오프셋을 반환해야 함', () => {
      const offsets = Rotation.getRotationOffsets(TetriminoType.I);

      expect(Array.isArray(offsets)).toBe(true);
      expect(offsets.length).toBeGreaterThan(0);
    });

    test('O 피스는 회전 오프셋이 없어야 함 (정사각형)', () => {
      const offsets = Rotation.getRotationOffsets(TetriminoType.O);

      // O 피스는 회전이 필요 없음
      expect(offsets.length).toBeLessThanOrEqual(1);
    });

    test('모든 테트로미노 타입의 오프셋을 지원해야 함', () => {
      const types = [TetriminoType.I, TetriminoType.O, TetriminoType.T,
                     TetriminoType.S, TetriminoType.Z, TetriminoType.J, TetriminoType.L];

      types.forEach((type) => {
        const offsets = Rotation.getRotationOffsets(type);
        expect(Array.isArray(offsets)).toBe(true);
      });
    });
  });

  describe('calculateNewPosition()', () => {
    test('오프셋을 적용한 새로운 위치를 반환해야 함', () => {
      const piece = createTestPiece(TetriminoType.I);
      const offset = { x: 1, y: -1 };

      const newPos = Rotation.calculateNewPosition(piece, offset);

      expect(newPos.x).toBe(5);
      expect(newPos.y).toBe(-1);
    });
  });

  describe('isValidRotation()', () => {
    test('유효한 회전인지 확인해야 함', () => {
      const board = createEmptyBoard(10, 20);
      const piece = createTestPiece(TetriminoType.T);

      const isValid = Rotation.isValidRotation(piece, board);

      expect(typeof isValid).toBe('boolean');
    });
  });

  describe('getNextRotationState()', () => {
    test('다음 회전 상태를 반환해야 함', () => {
      expect(Rotation.getNextRotationState(0)).toBe(1);
      expect(Rotation.getNextRotationState(1)).toBe(2);
      expect(Rotation.getNextRotationState(2)).toBe(3);
      expect(Rotation.getNextRotationState(3)).toBe(0);
    });

    test('회전 상태는 0-3 사이를 순환해야 함', () => {
      const states: number[] = [];
      let current = 0;

      for (let i = 0; i < 8; i++) {
        states.push(current);
        current = Rotation.getNextRotationState(current);
      }

      // 처음 4개는 0, 1, 2, 3 이어야 함
      expect(states[0]).toBe(0);
      expect(states[1]).toBe(1);
      expect(states[2]).toBe(2);
      expect(states[3]).toBe(3);

      // 다시 0으로 돌아와야 함
      expect(states[4]).toBe(0);
    });
  });

  describe('getPreviousRotationState()', () => {
    test('이전 회전 상태를 반환해야 함', () => {
      expect(Rotation.getPreviousRotationState(1)).toBe(0);
      expect(Rotation.getPreviousRotationState(2)).toBe(1);
    });

    test('0에서 이전은 3이어야 함 (순환)', () => {
      const prevRotation = Rotation.getPreviousRotationState(0);

      expect(prevRotation).toBe(3);
    });
  });

  describe('getWallKickOffsets()', () => {
    test('벽 킥 오프셋을 반환해야 함', () => {
      const offsets = Rotation.getWallKickOffsets(TetriminoType.I);

      expect(Array.isArray(offsets)).toBe(true);
      expect(offsets.length).toBeGreaterThan(0);
    });

    test('서로 다른 피스는 다른 벽 킥을 가질 수 있음', () => {
      const iOffsets = Rotation.getWallKickOffsets(TetriminoType.I);
      const tOffsets = Rotation.getWallKickOffsets(TetriminoType.T);

      // 벽 킥 오프셋이 존재해야 함
      expect(iOffsets.length).toBeGreaterThan(0);
      expect(tOffsets.length).toBeGreaterThan(0);
    });
  });

  describe('getAvailableRotations()', () => {
    test('회전 가능 범위를 확인해야 함', () => {
      const board = createEmptyBoard(10, 20);
      const piece = createTestPiece(TetriminoType.T);

      const available = Rotation.getAvailableRotations(piece, board);

      expect(['clockwise', 'counterClockwise', 'both', 'none']).toContain(available);
    });
  });

  describe('getSRSRotationTable()', () => {
    test('SRS 회전 테이블을 반환해야 함', () => {
      const table = Rotation.getSRSRotationTable();

      expect(table).toBeDefined();
      expect(table['I-0']).toBeDefined();
      expect(table['O-0']).toBeDefined();
      expect(table['T-0']).toBeDefined();
    });
  });
});
