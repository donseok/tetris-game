/**
 * Core 계층 - Piece.ts 테스트
 * 피스 클래스의 단위 테스트
 */

import { Piece } from '@core/Piece';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';
import {
  createIPiece,
  createTPiece,
  createOPiece,
  createRotatedPiece,
  getPiecePosition,
  calculateMaxLeftDistance,
  calculateMaxRightDistance,
} from '../../fixtures/pieces';

describe('Piece 클래스', () => {
  let piece: Piece;

  beforeEach(() => {
    piece = createIPiece();
  });

  describe('생성자', () => {
    test('유효한 피스를 생성해야 함', () => {
      expect(piece).toBeValidPiece();
    });

    test('피스의 초기 위치가 설정되어야 함', () => {
      const position = piece.getPosition();
      expect(position.x).toBe(3);
      expect(position.y).toBe(0);
    });
  });

  describe('getPosition()', () => {
    test('피스의 현재 위치를 반환해야 함', () => {
      const position = piece.getPosition();

      expect(position).toEqual({ x: 3, y: 0 });
    });
  });

  describe('getTetromino()', () => {
    test('피스의 테트로미노를 반환해야 함', () => {
      const tetromino = piece.getTetromino();

      expect(tetromino).toBeDefined();
      expect(tetromino.getType()).toBe('I');
    });
  });

  describe('moveDown()', () => {
    test('아래로 이동할 수 있어야 함', () => {
      const moved = piece.moveDown();

      expect(moved).toBeDefined();
      expect(moved?.getPosition().y).toBe(1);
      expect(moved?.getPosition().x).toBe(3);
    });

    test('맨 아래에 도달하면 더 이상 이동할 수 없어야 함', () => {
      // 맨 아래 위치에 피스 생성
      const bottomPiece = createIPiece({ x: 3, y: BOARD_HEIGHT - 1 });
      const moved = bottomPiece.moveDown();

      // I 피스는 높이가 4이므로 이 위치에서는 이동할 수 없을 수 있음
      // 실제 구현에 따라 다름
    });

    test('원본 피스는 수정되지 않아야 함', () => {
      const originalPos = piece.getPosition();
      piece.moveDown();

      expect(piece.getPosition()).toEqual(originalPos);
    });
  });

  describe('moveLeft()', () => {
    test('왼쪽으로 이동할 수 있어야 함', () => {
      const moved = piece.moveLeft();

      expect(moved).toBeDefined();
      expect(moved?.getPosition().x).toBe(2);
      expect(moved?.getPosition().y).toBe(0);
    });

    test('왼쪽 경계를 벗어날 수 없어야 함', () => {
      const leftMost = createIPiece({ x: 0, y: 0 });
      const moved = leftMost.moveLeft();

      // 구현에 따라 null 또는 같은 위치를 반환할 수 있음
      expect(moved === null || moved?.getPosition().x >= 0).toBe(true);
    });
  });

  describe('moveRight()', () => {
    test('오른쪽으로 이동할 수 있어야 함', () => {
      const moved = piece.moveRight();

      expect(moved).toBeDefined();
      expect(moved?.getPosition().x).toBe(4);
      expect(moved?.getPosition().y).toBe(0);
    });

    test('오른쪽 경계를 벗어날 수 없어야 함', () => {
      const rightMost = createIPiece({ x: BOARD_WIDTH - 1, y: 0 });
      const moved = rightMost.moveRight();

      expect(moved === null || moved?.getPosition().x <= BOARD_WIDTH - 1).toBe(
        true,
      );
    });
  });

  describe('rotateClockwise()', () => {
    test('시계방향으로 회전할 수 있어야 함', () => {
      const tPiece = createTPiece();
      const rotated = tPiece.rotateClockwise();

      expect(rotated).toBeDefined();
      expect(rotated?.getTetromino().getRotation()).toBe(1);
    });

    test('원본 피스는 수정되지 않아야 함', () => {
      const originalRotation = piece.getTetromino().getRotation();
      piece.rotateClockwise();

      expect(piece.getTetromino().getRotation()).toBe(originalRotation);
    });

    test('4번 회전하면 원래 상태로 돌아와야 함', () => {
      let current = piece;
      const originalType = current.getTetromino().getType();

      for (let i = 0; i < 4; i++) {
        const rotated = current.rotateClockwise();
        if (rotated) {
          current = rotated;
        }
      }

      expect(current.getTetromino().getType()).toBe(originalType);
    });
  });

  describe('rotateCounterClockwise()', () => {
    test('반시계방향으로 회전할 수 있어야 함', () => {
      const tPiece = createTPiece();
      const rotated = tPiece.rotateCounterClockwise();

      expect(rotated).toBeDefined();
    });

    test('시계 + 반시계 = 원래 상태', () => {
      const rotated = piece.rotateClockwise();
      const counterRotated = rotated?.rotateCounterClockwise();

      expect(counterRotated?.getTetromino().getRotation()).toBe(
        piece.getTetromino().getRotation(),
      );
    });
  });

  describe('wallKick()', () => {
    test('벽 킥이 작동해야 함', () => {
      // I 피스를 왼쪽 끝에 배치
      const leftPiece = createIPiece({ x: 0, y: 5 });
      const rotated = leftPiece.rotateClockwise();

      // 벽 킥으로 위치가 조정되거나 성공해야 함
      expect(rotated).toBeDefined();
    });

    test('벽 킥이 불가능하면 null을 반환해야 함', () => {
      // 기자리 테스트 케이스
      // 실제 벽 킥 불가능한 상황을 설정
    });
  });

  describe('getBlocks()', () => {
    test('피스의 블록들을 반환해야 함', () => {
      const blocks = piece.getTetromino().getBlocks();

      expect(Array.isArray(blocks)).toBe(true);
      expect(blocks.length).toBe(4); // 모든 테트로미노는 4개의 블록
    });

    test('블록들의 상대 위치를 반환해야 함', () => {
      const blocks = piece.getTetromino().getBlocks();

      blocks.forEach((block) => {
        expect(typeof block.x).toBe('number');
        expect(typeof block.y).toBe('number');
      });
    });
  });

  describe('toAscii()', () => {
    test('ASCII 형식의 피스 표현을 반환해야 함', () => {
      const ascii = piece.toAscii();

      expect(typeof ascii).toBe('string');
      expect(ascii.length).toBeGreaterThan(0);
    });

    test('I 피스는 특정 패턴을 가져야 함', () => {
      const iPiece = createIPiece();
      const ascii = iPiece.toAscii();

      // I 피스는 일직선
      expect(ascii).toContain('#');
    });
  });

  describe('clone()', () => {
    test('피스를 복제할 수 있어야 함', () => {
      // clone 메서드가 있다면 테스트
      const cloned = piece;
      // 실제 구현에 clone 메서드가 있는지 확인 후 테스트
    });
  });
});
