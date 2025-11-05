/**
 * 보드 상태 정의 - Board State Definition
 *
 * 게임 보드의 상태를 관리하는 인터페이스와 팩토리 함수를 제공합니다.
 */

import { Cell, Position } from './types';

/**
 * 게임 보드 상태를 나타내는 인터페이스
 * Represents the state of the game board
 */
export interface BoardState {
  readonly width: number;
  readonly height: number;
  readonly cells: ReadonlyArray<ReadonlyArray<Cell>>;
}

/**
 * 보드 상태를 생성하는 팩토리 함수
 * Factory function to create an empty board state
 *
 * @param width - 보드의 너비 (Board width, typically 10)
 * @param height - 보드의 높이 (Board height, typically 20)
 * @returns 초기화된 보드 상태 (Initialized board state with empty cells)
 */
export function createEmptyBoard(width: number, height: number): BoardState {
  const cells = Array.from({ length: height }, () =>
    Array.from({ length: width }, (): Cell => ({
      filled: false,
    }))
  );

  return {
    width,
    height,
    cells: cells as ReadonlyArray<ReadonlyArray<Cell>>,
  };
}

/**
 * 보드에서 특정 위치의 셀을 가져옵니다
 * Get a cell at a specific position on the board
 *
 * @param board - 게임 보드 상태
 * @param position - 조회할 위치
 * @returns 셀 정보, 범위 밖이면 undefined
 */
export function getCellAt(board: BoardState, position: Position): Cell | undefined {
  const { x, y } = position;

  if (x < 0 || x >= board.width || y < 0 || y >= board.height) {
    return undefined;
  }

  return board.cells[y][x];
}

/**
 * 보드의 특정 위치에 셀을 설정합니다
 * Set a cell at a specific position on the board
 *
 * @param board - 게임 보드 상태
 * @param position - 설정할 위치
 * @param cell - 설정할 셀 정보
 * @returns 새로운 보드 상태 (새 보드는 불변)
 */
export function setCellAt(board: BoardState, position: Position, cell: Cell): BoardState {
  const { x, y } = position;

  // 범위 확인
  if (x < 0 || x >= board.width || y < 0 || y >= board.height) {
    return board; // 범위 밖이면 변경 없음
  }

  // 새로운 보드 생성 (불변성 유지)
  const newCells = board.cells.map((row, rowIndex) =>
    rowIndex === y
      ? [
          ...row.slice(0, x),
          cell,
          ...row.slice(x + 1),
        ]
      : row
  );

  return {
    ...board,
    cells: newCells as ReadonlyArray<ReadonlyArray<Cell>>,
  };
}

/**
 * 여러 위치에 셀을 한 번에 설정합니다
 * Set multiple cells at once on the board
 *
 * @param board - 게임 보드 상태
 * @param cells - 설정할 셀 목록 (위치와 셀 정보 쌍)
 * @returns 새로운 보드 상태
 */
export function setCellsAt(
  board: BoardState,
  cells: ReadonlyArray<readonly [Position, Cell]>
): BoardState {
  let updatedBoard = board;

  for (const [position, cell] of cells) {
    updatedBoard = setCellAt(updatedBoard, position, cell);
  }

  return updatedBoard;
}

/**
 * 특정 행이 가득 찼는지 확인합니다
 * Check if a specific row is completely filled
 *
 * @param board - 게임 보드 상태
 * @param rowIndex - 확인할 행의 인덱스
 * @returns 행이 가득 찼으면 true
 */
export function isRowFull(board: BoardState, rowIndex: number): boolean {
  if (rowIndex < 0 || rowIndex >= board.height) {
    return false;
  }

  return board.cells[rowIndex].every((cell) => cell.filled);
}

/**
 * 가득 찬 행들의 인덱스를 찾습니다
 * Find all rows that are completely filled
 *
 * @param board - 게임 보드 상태
 * @returns 가득 찬 행의 인덱스 배열
 */
export function getFullRows(board: BoardState): ReadonlyArray<number> {
  const fullRows: number[] = [];

  for (let y = 0; y < board.height; y++) {
    if (isRowFull(board, y)) {
      fullRows.push(y);
    }
  }

  return fullRows;
}

/**
 * 특정 행을 제거하고 위의 행들을 아래로 이동시킵니다
 * Remove a specific row and shift rows above it down
 *
 * @param board - 게임 보드 상태
 * @param rowIndex - 제거할 행의 인덱스
 * @returns 새로운 보드 상태
 */
export function removeRow(board: BoardState, rowIndex: number): BoardState {
  if (rowIndex < 0 || rowIndex >= board.height) {
    return board;
  }

  // 빈 행을 맨 위에 추가하고, 해당 행을 제거합니다
  const newCells = [
    ...board.cells.slice(0, rowIndex),
    ...board.cells.slice(rowIndex + 1),
    Array.from({ length: board.width }, (): Cell => ({
      filled: false,
    })),
  ];

  return {
    ...board,
    cells: newCells as ReadonlyArray<ReadonlyArray<Cell>>,
  };
}

/**
 * 여러 행을 제거합니다
 * Remove multiple rows from the board
 *
 * @param board - 게임 보드 상태
 * @param rowIndices - 제거할 행의 인덱스 배열 (내림차순으로 정렬되어야 함)
 * @returns 새로운 보드 상태
 */
export function removeRows(board: BoardState, rowIndices: ReadonlyArray<number>): BoardState {
  // 인덱스를 내림차순으로 정렬하여 앞의 행 제거가 뒤의 인덱스에 영향을 주지 않도록 함
  const sortedIndices = [...rowIndices].sort((a, b) => b - a);

  let updatedBoard = board;

  for (const rowIndex of sortedIndices) {
    updatedBoard = removeRow(updatedBoard, rowIndex);
  }

  return updatedBoard;
}

/**
 * 보드가 비어있는지 확인합니다
 * Check if the board is completely empty
 *
 * @param board - 게임 보드 상태
 * @returns 보드가 비어있으면 true
 */
export function isEmpty(board: BoardState): boolean {
  return board.cells.every((row) => row.every((cell) => !cell.filled));
}

/**
 * 보드의 특정 영역의 높이를 계산합니다 (디버깅용)
 * Calculate the height of filled blocks in a specific column
 *
 * @param board - 게임 보드 상태
 * @param columnIndex - 확인할 열의 인덱스
 * @returns 가장 아래 채워진 셀의 행 인덱스 (없으면 -1)
 */
export function getColumnHeight(board: BoardState, columnIndex: number): number {
  if (columnIndex < 0 || columnIndex >= board.width) {
    return -1;
  }

  for (let y = board.height - 1; y >= 0; y--) {
    if (board.cells[y][columnIndex].filled) {
      return y;
    }
  }

  return -1;
}

/**
 * 보드의 모든 열의 높이를 반환합니다 (시각화용)
 * Get the heights of all columns on the board
 *
 * @param board - 게임 보드 상태
 * @returns 각 열의 높이 배열
 */
export function getHeightMap(board: BoardState): ReadonlyArray<number> {
  return Array.from({ length: board.width }, (_, columnIndex) =>
    getColumnHeight(board, columnIndex) + 1
  );
}
