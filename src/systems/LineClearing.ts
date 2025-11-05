/**
 * LineClearing 시스템
 * 완성된 줄 감지 및 제거
 */

import { BoardState } from '@models/board-state';
import { Cell } from '@models/types';

/**
 * LineClearing 시스템
 * 게임 보드의 완성된 줄을 감지하고 제거합니다.
 */
export class LineClearing {
  /**
   * 완성된 줄들을 감지합니다
   *
   * @param board - 게임 보드 상태
   * @returns 완성된 줄의 인덱스 배열 (위에서부터 시작)
   */
  static detectCompleteRows(board: BoardState): number[] {
    const completeRows: number[] = [];

    for (let y = 0; y < board.cells.length; y++) {
      if (this.isCompleteRow(board, y)) {
        completeRows.push(y);
      }
    }

    return completeRows;
  }

  /**
   * 특정 줄이 완성되었는지 확인합니다
   *
   * @param board - 게임 보드 상태
   * @param rowIndex - 줄의 인덱스
   * @returns 완성 여부
   */
  static isCompleteRow(board: BoardState, rowIndex: number): boolean {
    // 유효한 행 인덱스 확인
    if (rowIndex < 0 || rowIndex >= board.cells.length) {
      return false;
    }

    const row = board.cells[rowIndex];

    // 모든 셀이 채워져 있는지 확인
    return row.every((cell: Cell) => cell.filled);
  }

  /**
   * 완성된 줄들을 제거합니다
   *
   * @param board - 게임 보드 상태
   * @param rowIndices - 제거할 줄의 인덱스 배열
   * @returns 줄이 제거된 새로운 보드 상태
   */
  static clearRows(board: BoardState, rowIndices: number[]): BoardState {
    if (rowIndices.length === 0) {
      return board;
    }

    // 제거할 줄을 필터링합니다
    const newCells = board.cells.filter((_: ReadonlyArray<Cell>, index: number) => {
      return !rowIndices.includes(index);
    });

    // 위에서 빈 줄을 추가합니다 (중력 효과)
    const emptyRowCount = rowIndices.length;
    const emptyRows: ReadonlyArray<Cell>[] = Array.from(
      { length: emptyRowCount },
      () => Array.from(
        { length: board.width },
        (): Cell => ({ filled: false })
      ) as ReadonlyArray<Cell>
    );

    const finalCells = [...emptyRows, ...newCells] as ReadonlyArray<ReadonlyArray<Cell>>;

    return {
      width: board.width,
      height: board.height,
      cells: finalCells,
    };
  }

  /**
   * 특정 줄 위의 모든 블록을 한 줄 아래로 이동합니다
   *
   * @param board - 게임 보드 상태
   * @param rowIndex - 기준이 되는 줄의 인덱스
   * @returns 블록이 이동된 새로운 보드 상태
   */
  static dropBlocksAboveRow(board: BoardState, rowIndex: number): BoardState {
    // 유효한 행 인덱스 확인
    if (rowIndex < 0 || rowIndex >= board.cells.length) {
      return board;
    }

    // 보드를 복사합니다
    const newCells = board.cells.map((row: ReadonlyArray<Cell>) => [...row]);

    // rowIndex 위의 블록을 한 줄 아래로 이동합니다
    for (let y = rowIndex; y > 0; y--) {
      newCells[y] = [...newCells[y - 1]];
    }

    // 맨 위 줄을 빈 줄로 채웁니다
    newCells[0] = Array.from(
      { length: board.width },
      (): Cell => ({ filled: false })
    );

    return {
      width: board.width,
      height: board.height,
      cells: newCells as ReadonlyArray<ReadonlyArray<Cell>>,
    };
  }

  /**
   * 클리어된 줄의 개수를 반환합니다
   *
   * @param rowIndices - 클리어된 줄의 인덱스 배열
   * @returns 클리어된 줄의 개수
   */
  static calculateClearedLines(rowIndices: number[]): number {
    return rowIndices.length;
  }

  /**
   * 완성된 줄을 감지하고 제거합니다
   *
   * @param board - 게임 보드 상태
   * @returns 제거된 줄의 개수와 새로운 보드 상태
   */
  static detectAndClear(board: BoardState): {
    newBoard: BoardState;
    clearedCount: number;
  } {
    const completeRows = this.detectCompleteRows(board);
    const newBoard = this.clearRows(board, completeRows);
    const clearedCount = this.calculateClearedLines(completeRows);

    return {
      newBoard,
      clearedCount,
    };
  }

  /**
   * 전체 완성된 줄의 개수를 반환합니다
   *
   * @param board - 게임 보드 상태
   * @returns 완성된 줄의 개수
   */
  static getCompleteRowCount(board: BoardState): number {
    return this.detectCompleteRows(board).length;
  }

  /**
   * 라인 클리어 보너스 배수를 반환합니다
   * (1줄: 1.0x, 2줄: 1.5x, 3줄: 1.75x, 4줄: 2.0x)
   *
   * @param clearedLineCount - 클리어된 줄의 개수
   * @returns 스코어 배수
   */
  static calculateClearBonus(clearedLineCount: number): number {
    switch (clearedLineCount) {
      case 1:
        return 1.0;
      case 2:
        return 1.5;
      case 3:
        return 1.75;
      case 4:
        return 2.0;
      default:
        return 1.0;
    }
  }

  /**
   * 보드의 특정 범위의 행을 반환합니다
   *
   * @param board - 게임 보드 상태
   * @param startRow - 시작 행 인덱스
   * @param endRow - 종료 행 인덱스 (포함)
   * @returns 행 범위
   */
  static getRowRange(
    board: BoardState,
    startRow: number,
    endRow: number,
  ): ReadonlyArray<ReadonlyArray<Cell>> {
    if (startRow < 0 || endRow >= board.cells.length || startRow > endRow) {
      return [];
    }

    return board.cells.slice(startRow, endRow + 1);
  }
}
