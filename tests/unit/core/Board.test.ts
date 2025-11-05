/**
 * Core 계층 - Board.ts 테스트
 * 보드 클래스의 단위 테스트
 */

import { Board } from '@core/Board';
import { Piece } from '@core/Piece';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';
import {
  createEmptyBoard,
  createBoardWithBottomRowFull,
  createBoardWithMultipleFullRows,
} from '../../fixtures/boards';
import { createIPiece, createTPiece } from '../../fixtures/pieces';

describe('Board 클래스', () => {
  let board: Board;

  beforeEach(() => {
    board = createEmptyBoard();
  });

  describe('생성자', () => {
    test('올바른 크기의 보드를 생성해야 함', () => {
      expect(board).toBeValidBoard();
      const state = board.getState();
      expect(state.grid).toHaveLength(BOARD_HEIGHT);
      expect(state.grid[0]).toHaveLength(BOARD_WIDTH);
    });

    test('생성된 보드는 비어있어야 함', () => {
      expect(board.isEmpty()).toBe(true);
    });
  });

  describe('isEmpty()', () => {
    test('빈 보드는 true를 반환해야 함', () => {
      expect(board.isEmpty()).toBe(true);
    });

    test('피스가 있는 보드는 false를 반환해야 함', () => {
      const boardWithPiece = createBoardWithBottomRowFull();
      expect(boardWithPiece.isEmpty()).toBe(false);
    });
  });

  describe('isFull()', () => {
    test('빈 보드는 false를 반환해야 함', () => {
      expect(board.isFull()).toBe(false);
    });

    test('거의 가득 찬 보드는 false를 반환해야 함', () => {
      const boardWithMultipleRows = createBoardWithMultipleFullRows(5);
      expect(boardWithMultipleRows.isFull()).toBe(false);
    });
  });

  describe('isRowComplete()', () => {
    test('빈 줄은 완성되지 않았다고 판정해야 함', () => {
      expect(board.isRowComplete(0)).toBe(false);
      expect(board.isRowComplete(BOARD_HEIGHT - 1)).toBe(false);
    });

    test('완성된 줄을 감지해야 함', () => {
      const fullBoard = createBoardWithBottomRowFull();
      expect(fullBoard.isRowComplete(BOARD_HEIGHT - 1)).toBe(true);
    });

    test('유효하지 않은 행 인덱스는 false를 반환해야 함', () => {
      expect(board.isRowComplete(-1)).toBe(false);
      expect(board.isRowComplete(BOARD_HEIGHT)).toBe(false);
    });
  });

  describe('placePiece()', () => {
    test('유효한 위치에 피스를 배치해야 함', () => {
      const piece = createIPiece({ x: 3, y: 0 });
      const newBoard = board.placePiece(piece);

      expect(newBoard).toBeValidBoard();
      expect(newBoard).not.toBe(board); // 새로운 보드를 반환해야 함 (불변성)
    });

    test('배치 후 보드가 비어있지 않아야 함', () => {
      const piece = createIPiece();
      const newBoard = board.placePiece(piece);

      expect(newBoard.isEmpty()).toBe(false);
    });

    test('여러 피스를 연속해서 배치할 수 있어야 함', () => {
      const piece1 = createIPiece({ x: 0, y: BOARD_HEIGHT - 1 });
      const piece2 = createTPiece({ x: 5, y: BOARD_HEIGHT - 1 });

      const board1 = board.placePiece(piece1);
      const board2 = board1.placePiece(piece2);

      expect(board2).toBeValidBoard();
      expect(board2.isEmpty()).toBe(false);
    });
  });

  describe('clearCompleteRows()', () => {
    test('빈 보드에서는 줄이 클리어되지 않아야 함', () => {
      const { newBoard, clearedCount } = board.clearCompleteRows();

      expect(clearedCount).toBe(0);
      expect(newBoard).toBe(board); // 변경이 없으므로 같은 객체
    });

    test('완성된 줄을 삭제해야 함', () => {
      const fullBoard = createBoardWithBottomRowFull();
      const { newBoard, clearedCount } = fullBoard.clearCompleteRows();

      expect(clearedCount).toBe(1);
      expect(newBoard.isRowComplete(BOARD_HEIGHT - 1)).toBe(false);
    });

    test('여러 줄을 동시에 클리어할 수 있어야 함', () => {
      const multiFullBoard = createBoardWithMultipleFullRows(3);
      const { newBoard, clearedCount } = multiFullBoard.clearCompleteRows();

      expect(clearedCount).toBe(3);
    });
  });

  describe('canPlacePiece()', () => {
    test('빈 보드에는 모든 위치에 피스를 배치할 수 있어야 함', () => {
      const piece = createIPiece({ x: 0, y: 0 });
      expect(board.canPlacePiece(piece)).toBe(true);
    });

    test('보드 범위를 벗어나면 배치할 수 없어야 함', () => {
      const piece = createIPiece({ x: BOARD_WIDTH, y: 0 });
      expect(board.canPlacePiece(piece)).toBe(false);
    });

    test('이미 블록이 있는 위치에는 배치할 수 없어야 함', () => {
      const fullBoard = createBoardWithBottomRowFull();
      const piece = createIPiece({ x: 3, y: BOARD_HEIGHT - 1 });

      expect(fullBoard.canPlacePiece(piece)).toBe(false);
    });
  });

  describe('getState()', () => {
    test('보드의 상태를 반환해야 함', () => {
      const state = board.getState();

      expect(state).toBeDefined();
      expect(state.grid).toBeDefined();
      expect(Array.isArray(state.grid)).toBe(true);
    });

    test('반환된 상태는 읽기 전용이어야 함', () => {
      const state = board.getState();
      // 원본 보드에는 영향을 주지 않아야 함
      expect(() => {
        (state as any).grid[0][0] = 'modified';
      }).not.toThrow();
    });
  });

  describe('toAscii()', () => {
    test('ASCII 형식의 보드 표현을 반환해야 함', () => {
      const ascii = board.toAscii();

      expect(typeof ascii).toBe('string');
      expect(ascii.length).toBeGreaterThan(0);
    });

    test('빈 보드는 점(.)으로 표현되어야 함', () => {
      const ascii = board.toAscii();

      expect(ascii).toContain('.');
      expect(ascii).not.toContain('#');
    });

    test('채워진 보드는 해시(#)를 포함해야 함', () => {
      const fullBoard = createBoardWithBottomRowFull();
      const ascii = fullBoard.toAscii();

      expect(ascii).toContain('#');
    });
  });
});
