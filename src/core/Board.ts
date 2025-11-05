/**
 * 보드 - Board State Manager
 *
 * 게임 보드의 상태를 관리하고 블록을 배치합니다.
 */

import {
  Cell,
  Position,
} from '@models/types';
import {
  BoardState,
  createEmptyBoard,
  setCellAt,
  setCellsAt,
  removeRows,
  getFullRows,
  isEmpty,
} from '@models/board-state';
import { Piece } from './Piece';
import { Collision } from './Collision';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';

/**
 * 게임 보드를 관리하는 클래스
 * Manages the game board state and piece placement
 */
export class Board {
  private state: BoardState;

  /**
   * 보드를 초기화합니다
   * Initialize the board
   *
   * @param width - 보드 너비 (기본값: 10)
   * @param height - 보드 높이 (기본값: 20)
   */
  constructor(width: number = BOARD_WIDTH, height: number = BOARD_HEIGHT) {
    this.state = createEmptyBoard(width, height);
  }

  /**
   * 보드 상태를 반환합니다
   * Get the current board state
   */
  public getState(): BoardState {
    return this.state;
  }

  /**
   * 보드를 초기화합니다
   * Reset the board
   */
  public reset(): void {
    this.state = createEmptyBoard(this.state.width, this.state.height);
  }

  /**
   * 보드의 너비를 반환합니다
   * Get the board width
   */
  public getWidth(): number {
    return this.state.width;
  }

  /**
   * 보드의 높이를 반환합니다
   * Get the board height
   */
  public getHeight(): number {
    return this.state.height;
  }

  /**
   * 특정 위치의 셀 정보를 반환합니다
   * Get the cell at a position
   *
   * @param position - 위치
   * @returns 셀 정보 또는 undefined (범위 외)
   */
  public getCellAt(position: Position): Cell | undefined {
    if (position.x < 0 || position.x >= this.state.width ||
        position.y < 0 || position.y >= this.state.height) {
      return undefined;
    }
    return this.state.cells[position.y][position.x];
  }

  /**
   * 보드가 비어있는지 확인합니다
   * Check if the board is empty
   */
  public isEmpty(): boolean {
    return isEmpty(this.state);
  }

  /**
   * 피스를 보드에 배치합니다
   * Place a piece on the board
   *
   * @param piece - 배치할 피스
   * @returns 배치 성공 여부
   */
  public placePiece(piece: Piece): boolean {
    // 배치 가능 확인
    const pieceInterface = piece.getInterface();
    if (Collision.checkCollision(pieceInterface, this.state)) {
      return false;
    }

    // 블록 위치 계산
    const positions = Collision.getAbsolutePositions(pieceInterface);
    const color = piece.getColor();

    // 보드에 블록 추가
    const updates: Array<readonly [Position, Cell]> = positions.map((pos) => [
      pos,
      { filled: true, color },
    ]);

    this.state = setCellsAt(this.state, updates);
    return true;
  }

  /**
   * 특정 위치에 셀을 설정합니다
   * Set a cell at a position
   *
   * @param position - 위치
   * @param cell - 셀 정보
   */
  public setCellAt(position: Position, cell: Cell): void {
    this.state = setCellAt(this.state, position, cell);
  }

  /**
   * 가득 찬 행들을 찾아 제거합니다
   * Find and remove complete rows
   *
   * @returns 제거된 행의 인덱스 배열
   */
  public clearCompleteRows(): ReadonlyArray<number> {
    const fullRows = getFullRows(this.state);

    if (fullRows.length > 0) {
      this.state = removeRows(this.state, fullRows);
    }

    return fullRows;
  }

  /**
   * 특정 행이 가득 찼는지 확인합니다
   * Check if a row is complete
   *
   * @param rowIndex - 행 인덱스
   * @returns 가득 찼으면 true
   */
  public isRowComplete(rowIndex: number): boolean {
    if (rowIndex < 0 || rowIndex >= this.state.height) {
      return false;
    }

    const row = this.state.cells[rowIndex];
    return row.every((cell) => cell.filled);
  }

  /**
   * 보드의 특정 행 범위를 지웁니다
   * Clear a range of rows
   *
   * @param startRow - 시작 행 인덱스
   * @param endRow - 끝 행 인덱스 (포함)
   */
  public clearRows(startRow: number, endRow: number): void {
    const rowsToClear: number[] = [];

    for (let i = startRow; i <= endRow && i < this.state.height; i++) {
      if (i >= 0) {
        rowsToClear.push(i);
      }
    }

    if (rowsToClear.length > 0) {
      this.state = removeRows(this.state, rowsToClear);
    }
  }

  /**
   * 보드의 모든 행을 지웁니다
   * Clear the entire board
   */
  public clearAll(): void {
    this.reset();
  }

  /**
   * 보드를 ASCII로 시각화합니다 (디버깅용)
   * Visualize board as ASCII art
   *
   * @param piece - 현재 피스 (선택사항)
   * @returns ASCII 표현
   */
  public toAscii(piece?: Piece): string {
    const piecePositions = piece ? Collision.getAbsolutePositions(piece.getInterface()) : [];
    const lines: string[] = [];

    for (let y = 0; y < this.state.height; y++) {
      let line = '';
      for (let x = 0; x < this.state.width; x++) {
        const isPartOfPiece = piecePositions.some((pos) => pos.x === x && pos.y === y);

        if (isPartOfPiece) {
          line += '◇'; // 현재 피스
        } else {
          const cell = this.state.cells[y][x];
          line += cell.filled ? '█' : '·';
        }
      }
      lines.push(line);
    }

    return lines.join('\n');
  }

  /**
   * 보드의 높이 맵을 반환합니다
   * Get height map of the board
   *
   * @returns 각 열의 높이 배열
   */
  public getHeightMap(): ReadonlyArray<number> {
    const heights: number[] = [];

    for (let x = 0; x < this.state.width; x++) {
      let height = 0;
      for (let y = this.state.height - 1; y >= 0; y--) {
        if (this.state.cells[y][x].filled) {
          height = this.state.height - y;
          break;
        }
      }
      heights.push(height);
    }

    return heights;
  }

  /**
   * 보드의 채워진 셀 개수를 반환합니다
   * Get the number of filled cells
   */
  public getFilledCellCount(): number {
    let count = 0;

    for (const row of this.state.cells) {
      for (const cell of row) {
        if (cell.filled) {
          count++;
        }
      }
    }

    return count;
  }

  /**
   * 보드의 빈 셀 개수를 반환합니다
   * Get the number of empty cells
   */
  public getEmptyCellCount(): number {
    const totalCells = this.state.width * this.state.height;
    return totalCells - this.getFilledCellCount();
  }

  /**
   * 보드의 채우기율을 반환합니다
   * Get the fill rate of the board (0-1)
   */
  public getFillRate(): number {
    const totalCells = this.state.width * this.state.height;
    return this.getFilledCellCount() / totalCells;
  }

  /**
   * 보드의 특정 행을 반환합니다
   * Get a specific row
   *
   * @param rowIndex - 행 인덱스
   * @returns 행 데이터
   */
  public getRow(rowIndex: number): ReadonlyArray<Cell> | undefined {
    if (rowIndex < 0 || rowIndex >= this.state.height) {
      return undefined;
    }
    return this.state.cells[rowIndex];
  }

  /**
   * 보드 상태를 딥 복사합니다
   * Clone the board
   */
  public clone(): Board {
    const newBoard = new Board(this.state.width, this.state.height);

    // 현재 상태를 복사
    const cells = this.state.cells.map((row) => [...row]);
    newBoard.state = {
      ...this.state,
      cells: cells as ReadonlyArray<ReadonlyArray<Cell>>,
    };

    return newBoard;
  }

  /**
   * 보드의 정보를 문자열로 반환합니다
   * Get string representation
   */
  public toString(): string {
    return `Board(${this.state.width}x${this.state.height}, filled=${this.getFilledCellCount()})`;
  }
}
