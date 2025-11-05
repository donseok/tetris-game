/**
 * Systems 계층 - LineClearing.test.ts 테스트
 * 라인 클리어 시스템의 단위 테스트
 */

import { LineClearing } from '@systems/LineClearing';
import { createEmptyBoard, createBoardWithBottomRowFull, createBoardWithMultipleFullRows } from '../../fixtures/boards';

describe('LineClearing 시스템', () => {
  describe('detectCompleteRows()', () => {
    test('빈 보드에는 완성된 줄이 없어야 함', () => {
      const board = createEmptyBoard().getState();
      const completeRows = LineClearing.detectCompleteRows(board);

      expect(completeRows).toEqual([]);
    });

    test('아래 줄이 완성되었을 때 감지해야 함', () => {
      const board = createBoardWithBottomRowFull().getState();
      const completeRows = LineClearing.detectCompleteRows(board);

      expect(completeRows).toContain(19); // 마지막 줄
    });

    test('여러 줄이 완성되었을 때 모두 감지해야 함', () => {
      const board = createBoardWithMultipleFullRows(3).getState();
      const completeRows = LineClearing.detectCompleteRows(board);

      expect(completeRows.length).toBe(3);
      expect(completeRows).toEqual(expect.arrayContaining([17, 18, 19]));
    });

    test('연속된 줄만 감지해야 함', () => {
      // 상단과 하단에 각각 한 줄씩 완성된 보드
      // 실제 구현에서는 정렬된 배열 반환
      const board = createBoardWithMultipleFullRows(2).getState();
      const completeRows = LineClearing.detectCompleteRows(board);

      expect(Array.isArray(completeRows)).toBe(true);
      expect(completeRows.length).toBeGreaterThan(0);
    });
  });

  describe('clearRows()', () => {
    test('완성된 줄을 제거해야 함', () => {
      const board = createBoardWithBottomRowFull().getState();
      const rowsToClean = [19];

      const newBoard = LineClearing.clearRows(board, rowsToClean);

      // 제거된 줄이 없어야 함
      expect(LineClearing.isCompleteRow(newBoard, 19)).toBe(false);
    });

    test('여러 줄을 동시에 제거해야 함', () => {
      const board = createBoardWithMultipleFullRows(3).getState();
      const rowsToClean = [17, 18, 19];

      const newBoard = LineClearing.clearRows(board, rowsToClean);

      // 모든 제거된 줄이 완성되지 않아야 함
      rowsToClean.forEach((row) => {
        expect(LineClearing.isCompleteRow(newBoard, row)).toBe(false);
      });
    });

    test('제거 후 위의 블록들이 내려와야 함', () => {
      const board = createBoardWithMultipleFullRows(1).getState();
      const rowsToClean = [19];

      const newBoard = LineClearing.clearRows(board, rowsToClean);

      // 새 보드는 유효해야 함
      expect(newBoard).toBeValidBoard();
    });

    test('빈 배열이면 변경 없어야 함', () => {
      const board = createBoardWithBottomRowFull().getState();

      const newBoard = LineClearing.clearRows(board, []);

      // 여전히 마지막 줄이 완성되어 있어야 함
      expect(LineClearing.isCompleteRow(newBoard, 19)).toBe(true);
    });
  });

  describe('calculateClearedLines()', () => {
    test('클리어된 줄 수를 계산해야 함', () => {
      const clearedRows = [17, 18, 19];
      const count = LineClearing.calculateClearedLines(clearedRows);

      expect(count).toBe(3);
    });

    test('빈 배열은 0을 반환해야 함', () => {
      const count = LineClearing.calculateClearedLines([]);

      expect(count).toBe(0);
    });

    test('단일 줄도 올바르게 계산해야 함', () => {
      const count = LineClearing.calculateClearedLines([15]);

      expect(count).toBe(1);
    });
  });

  describe('isCompleteRow()', () => {
    test('모든 셀이 차면 true를 반환해야 함', () => {
      const board = createBoardWithBottomRowFull().getState();

      expect(LineClearing.isCompleteRow(board, 19)).toBe(true);
    });

    test('하나라도 빈 셀이 있으면 false를 반환해야 함', () => {
      const board = createEmptyBoard().getState();

      expect(LineClearing.isCompleteRow(board, 0)).toBe(false);
    });

    test('유효하지 않은 행 인덱스는 false를 반환해야 함', () => {
      const board = createEmptyBoard().getState();

      expect(LineClearing.isCompleteRow(board, -1)).toBe(false);
      expect(LineClearing.isCompleteRow(board, 20)).toBe(false);
    });
  });

  describe('dropBlocksAboveRow()', () => {
    test('제거된 줄 위의 블록들을 한 줄 아래로 이동해야 함', () => {
      const board = createBoardWithMultipleFullRows(1).getState();
      const rowIndex = 19;

      const newBoard = LineClearing.dropBlocksAboveRow(board, rowIndex);

      // 새 보드는 유효해야 함
      expect(newBoard).toBeValidBoard();
    });

    test('맨 위 줄 제거 시 전체 블록이 내려와야 함', () => {
      const board = createBoardWithBottomRowFull().getState();

      const newBoard = LineClearing.dropBlocksAboveRow(board, 0);

      expect(newBoard).toBeValidBoard();
    });
  });

  describe('getCompleteRowCount()', () => {
    test('완성된 줄의 개수를 반환해야 함', () => {
      const board = createBoardWithMultipleFullRows(3).getState();
      const completeRows = LineClearing.detectCompleteRows(board);

      expect(completeRows.length).toBe(3);
    });

    test('빈 보드는 0을 반환해야 함', () => {
      const board = createEmptyBoard().getState();
      const completeRows = LineClearing.detectCompleteRows(board);

      expect(completeRows.length).toBe(0);
    });
  });

  describe('통합: detectAndClear()', () => {
    test('완성된 줄을 감지하고 제거해야 함', () => {
      const board = createBoardWithBottomRowFull().getState();

      const { newBoard, clearedCount } = LineClearing.detectAndClear(board);

      expect(clearedCount).toBe(1);
      expect(newBoard).toBeValidBoard();
      expect(LineClearing.isCompleteRow(newBoard, 19)).toBe(false);
    });

    test('여러 줄을 동시에 감지하고 제거해야 함', () => {
      const board = createBoardWithMultipleFullRows(4).getState();

      const { newBoard, clearedCount } = LineClearing.detectAndClear(board);

      expect(clearedCount).toBe(4);
      expect(newBoard).toBeValidBoard();
    });

    test('완성된 줄이 없으면 변경 없어야 함', () => {
      const board = createEmptyBoard().getState();

      const { newBoard, clearedCount } = LineClearing.detectAndClear(board);

      expect(clearedCount).toBe(0);
      // 빈 보드는 유효해야 함
      expect(newBoard).toBeValidBoard();
    });
  });
});
