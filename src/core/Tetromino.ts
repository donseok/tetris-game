/**
 * 테트로미노 - Tetromino Block Manager
 *
 * 테트로미노 블록의 형태와 회전을 관리합니다.
 */

import { Position, TetriminoType, RotationState } from '@models/types';
import { getTetriminoShape, getTetriminoBlocks, getTetriminoColor } from '@models/tetromino-data';

/**
 * 테트로미노 형태 관리 클래스
 * Manages tetromino shape and rotation
 */
export class Tetromino {
  private readonly type: TetriminoType;
  private rotation: RotationState;

  /**
   * 테트로미노를 초기화합니다
   * Initialize a tetromino
   *
   * @param type - 테트로미노 타입
   * @param initialRotation - 초기 회전 상태 (기본값: 0)
   */
  constructor(type: TetriminoType, initialRotation: RotationState = 0) {
    this.type = type;
    this.rotation = initialRotation;
  }

  /**
   * 테트로미노 타입을 반환합니다
   * Get the tetromino type
   */
  public getType(): TetriminoType {
    return this.type;
  }

  /**
   * 현재 회전 상태를 반환합니다
   * Get the current rotation state
   */
  public getRotation(): RotationState {
    return this.rotation;
  }

  /**
   * 색상을 반환합니다
   * Get the color of this tetromino
   */
  public getColor(): string {
    return getTetriminoColor(this.type);
  }

  /**
   * 현재 회전 상태에서의 블록들을 반환합니다 (상대 좌표)
   * Get the blocks at current rotation state (relative coordinates)
   */
  public getBlocks(): ReadonlyArray<Position> {
    return getTetriminoBlocks(this.type, this.rotation);
  }

  /**
   * 모든 회전 상태에서의 블록들을 반환합니다
   * Get blocks for all rotation states
   */
  public getAllRotations(): ReadonlyArray<ReadonlyArray<Position>> {
    const shape = getTetriminoShape(this.type);
    return shape.blocks;
  }

  /**
   * 시계 방향으로 회전합니다
   * Rotate clockwise
   *
   * @returns 새로운 회전 상태
   */
  public rotateClockwise(): RotationState {
    this.rotation = ((this.rotation + 1) % 4) as RotationState;
    return this.rotation;
  }

  /**
   * 반시계 방향으로 회전합니다
   * Rotate counter-clockwise
   *
   * @returns 새로운 회전 상태
   */
  public rotateCounterClockwise(): RotationState {
    this.rotation = ((this.rotation + 3) % 4) as RotationState;
    return this.rotation;
  }

  /**
   * 특정 회전 상태로 설정합니다
   * Set rotation to a specific state
   *
   * @param rotation - 회전 상태
   */
  public setRotation(rotation: RotationState): void {
    this.rotation = rotation % 4;
  }

  /**
   * 회전을 초기화합니다
   * Reset rotation to spawn state
   */
  public resetRotation(): void {
    this.rotation = 0;
  }

  /**
   * 테트로미노의 경계박스를 계산합니다 (상대 좌표)
   * Get the bounding box of the tetromino
   *
   * @returns { minX, minY, maxX, maxY }
   */
  public getBoundingBox(): { minX: number; maxX: number; minY: number; maxY: number } {
    const blocks = this.getBlocks();

    if (blocks.length === 0) {
      return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
    }

    let minX = blocks[0].x;
    let maxX = blocks[0].x;
    let minY = blocks[0].y;
    let maxY = blocks[0].y;

    for (const block of blocks) {
      minX = Math.min(minX, block.x);
      maxX = Math.max(maxX, block.x);
      minY = Math.min(minY, block.y);
      maxY = Math.max(maxY, block.y);
    }

    return { minX, maxX, minY, maxY };
  }

  /**
   * 테트로미노의 너비를 계산합니다
   * Get the width of the tetromino at current rotation
   */
  public getWidth(): number {
    const bbox = this.getBoundingBox();
    return bbox.maxX - bbox.minX + 1;
  }

  /**
   * 테트로미노의 높이를 계산합니다
   * Get the height of the tetromino at current rotation
   */
  public getHeight(): number {
    const bbox = this.getBoundingBox();
    return bbox.maxY - bbox.minY + 1;
  }

  /**
   * 테트로미노가 정사각형인지 확인합니다
   * Check if tetromino is square (O-type)
   */
  public isSquare(): boolean {
    const width = this.getWidth();
    const height = this.getHeight();
    return width === height && width === 2;
  }

  /**
   * 회전해도 크기가 변하지 않는지 확인합니다
   * Check if tetromino has the same size after rotation (O-type and I-type in horizontal)
   */
  public hasFixedSize(): boolean {
    if (this.type === TetriminoType.O) {
      return true; // O-type always has fixed size
    }

    // I-type alternates between 1x4 and 4x1
    if (this.type === TetriminoType.I) {
      const currentSize = this.getWidth() * this.getHeight();
      this.rotateClockwise();
      const rotatedSize = this.getWidth() * this.getHeight();
      this.rotateCounterClockwise();

      return currentSize === rotatedSize;
    }

    return false;
  }

  /**
   * 테트로미노를 복제합니다
   * Clone this tetromino
   */
  public clone(): Tetromino {
    return new Tetromino(this.type, this.rotation);
  }

  /**
   * 테트로미노의 정보를 문자열로 반환합니다
   * Get string representation of the tetromino
   */
  public toString(): string {
    return `Tetromino(type=${this.type}, rotation=${this.rotation})`;
  }

  /**
   * 테트로미노를 ASCII로 시각화합니다 (디버깅용)
   * Visualize tetromino as ASCII art
   */
  public toAscii(): string {
    const blocks = this.getBlocks();
    const bbox = this.getBoundingBox();
    const width = bbox.maxX - bbox.minX + 1;
    const height = bbox.maxY - bbox.minY + 1;

    // 그리드 생성
    const grid: string[][] = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => '.')
    );

    // 블록 배치
    for (const block of blocks) {
      const x = block.x - bbox.minX;
      const y = block.y - bbox.minY;
      grid[y][x] = '█';
    }

    // 문자열로 변환
    return grid.map((row) => row.join('')).join('\n');
  }
}
