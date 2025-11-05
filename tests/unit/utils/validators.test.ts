/**
 * Utils 계층 - validators.ts 테스트
 * 검증 함수들의 단위 테스트
 */

import {
  isValidPosition,
  isValidBoard,
  isValidPiece,
  isTetriminoType,
  isGameStatus,
} from '@utils/validators';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';

describe('validators.ts - 검증 유틸리티', () => {
  describe('isValidPosition()', () => {
    test('유효한 위치는 true를 반환해야 함', () => {
      expect(isValidPosition({ x: 0, y: 0 })).toBe(true);
      expect(isValidPosition({ x: 5, y: 10 })).toBe(true);
      expect(isValidPosition({ x: BOARD_WIDTH - 1, y: BOARD_HEIGHT - 1 })).toBe(
        true,
      );
    });

    test('음수 좌표는 false를 반환해야 함', () => {
      expect(isValidPosition({ x: -1, y: 5 })).toBe(false);
      expect(isValidPosition({ x: 5, y: -1 })).toBe(false);
      expect(isValidPosition({ x: -1, y: -1 })).toBe(false);
    });

    test('보드 범위를 벗어나면 false를 반환해야 함', () => {
      expect(isValidPosition({ x: BOARD_WIDTH, y: 5 })).toBe(false);
      expect(isValidPosition({ x: 5, y: BOARD_HEIGHT })).toBe(false);
    });

    test('정수가 아닌 값은 false를 반환해야 함', () => {
      expect(isValidPosition({ x: 5.5, y: 10 })).toBe(false);
      expect(isValidPosition({ x: 5, y: 10.5 })).toBe(false);
    });
  });

  describe('isValidBoard()', () => {
    test('유효한 보드는 true를 반환해야 함', () => {
      const validBoard = {
        grid: Array(BOARD_HEIGHT)
          .fill(null)
          .map(() => Array(BOARD_WIDTH).fill(null)),
      };

      expect(isValidBoard(validBoard)).toBe(true);
    });

    test('grid 속성이 없으면 false를 반환해야 함', () => {
      expect(isValidBoard({})).toBe(false);
      expect(isValidBoard({ something: 'else' })).toBe(false);
    });

    test('grid가 배열이 아니면 false를 반환해야 함', () => {
      expect(isValidBoard({ grid: 'not an array' })).toBe(false);
      expect(isValidBoard({ grid: null })).toBe(false);
    });

    test('잘못된 크기의 grid는 false를 반환해야 함', () => {
      const invalidBoard = {
        grid: Array(BOARD_HEIGHT - 1)
          .fill(null)
          .map(() => Array(BOARD_WIDTH).fill(null)),
      };

      expect(isValidBoard(invalidBoard)).toBe(false);
    });

    test('잘못된 셀 값은 false를 반환해야 함', () => {
      const invalidBoard = {
        grid: Array(BOARD_HEIGHT)
          .fill(null)
          .map(() =>
            Array(BOARD_WIDTH).fill({ invalid: 'object' })
          ),
      };

      expect(isValidBoard(invalidBoard)).toBe(false);
    });
  });

  describe('isValidPiece()', () => {
    test('유효한 피스는 true를 반환해야 함', () => {
      const validPiece = {
        position: { x: 5, y: 0 },
        tetromino: {
          type: 'I',
          rotation: 0,
          blocks: [
            { x: 0, y: 0 },
            { x: 1, y: 0 },
            { x: 2, y: 0 },
            { x: 3, y: 0 },
          ],
        },
      };

      expect(isValidPiece(validPiece)).toBe(true);
    });

    test('position이 없으면 false를 반환해야 함', () => {
      const invalidPiece = {
        tetromino: {
          type: 'I',
          rotation: 0,
          blocks: [{ x: 0, y: 0 }],
        },
      };

      expect(isValidPiece(invalidPiece)).toBe(false);
    });

    test('tetromino이 없으면 false를 반환해야 함', () => {
      const invalidPiece = {
        position: { x: 5, y: 0 },
      };

      expect(isValidPiece(invalidPiece)).toBe(false);
    });

    test('유효하지 않은 position은 false를 반환해야 함', () => {
      const invalidPiece = {
        position: { x: -1, y: 0 },
        tetromino: {
          type: 'I',
          rotation: 0,
          blocks: [{ x: 0, y: 0 }],
        },
      };

      expect(isValidPiece(invalidPiece)).toBe(false);
    });
  });

  describe('isTetriminoType()', () => {
    test('유효한 테트로미노 타입은 true를 반환해야 함', () => {
      expect(isTetriminoType('I')).toBe(true);
      expect(isTetriminoType('O')).toBe(true);
      expect(isTetriminoType('T')).toBe(true);
      expect(isTetriminoType('S')).toBe(true);
      expect(isTetriminoType('Z')).toBe(true);
      expect(isTetriminoType('J')).toBe(true);
      expect(isTetriminoType('L')).toBe(true);
    });

    test('유효하지 않은 테트로미노 타입은 false를 반환해야 함', () => {
      expect(isTetriminoType('X')).toBe(false);
      expect(isTetriminoType('invalid')).toBe(false);
      expect(isTetriminoType('')).toBe(false);
      expect(isTetriminoType('i')).toBe(false); // 소문자
    });

    test('null이나 undefined는 false를 반환해야 함', () => {
      expect(isTetriminoType(null as unknown as string)).toBe(false);
      expect(isTetriminoType(undefined as unknown as string)).toBe(false);
    });
  });

  describe('isGameStatus()', () => {
    test('유효한 게임 상태는 true를 반환해야 함', () => {
      expect(isGameStatus('IDLE')).toBe(true);
      expect(isGameStatus('PLAYING')).toBe(true);
      expect(isGameStatus('PAUSED')).toBe(true);
      expect(isGameStatus('GAME_OVER')).toBe(true);
    });

    test('유효하지 않은 게임 상태는 false를 반환해야 함', () => {
      expect(isGameStatus('INVALID')).toBe(false);
      expect(isGameStatus('idle')).toBe(false); // 소문자
      expect(isGameStatus('PLAYING ')).toBe(false); // 공백
      expect(isGameStatus('')).toBe(false);
    });

    test('null이나 undefined는 false를 반환해야 함', () => {
      expect(isGameStatus(null as unknown as string)).toBe(false);
      expect(isGameStatus(undefined as unknown as string)).toBe(false);
    });
  });
});
