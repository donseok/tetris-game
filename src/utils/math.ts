/**
 * 수학 유틸리티 - Math Utilities
 *
 * 게임에서 자주 사용되는 수학 함수들을 제공합니다.
 */

import { Position, Dimensions } from '@models/types';

/**
 * 값을 최소값과 최대값 사이로 제한합니다
 * Clamp a value between min and max
 *
 * @param value - 제한할 값
 * @param min - 최소값
 * @param max - 최대값
 * @returns 제한된 값
 *
 * @example
 * clamp(5, 0, 10) // 5
 * clamp(-5, 0, 10) // 0
 * clamp(15, 0, 10) // 10
 */
export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/**
 * 좌표가 범위 내에 있는지 확인합니다
 * Check if a position is within the given bounds
 *
 * @param position - 확인할 위치
 * @param dimensions - 범위
 * @returns 범위 내에 있으면 true
 *
 * @example
 * isInBounds({ x: 5, y: 10 }, { width: 10, height: 20 }) // true
 * isInBounds({ x: 10, y: 10 }, { width: 10, height: 20 }) // false (x는 0-9)
 */
export function isInBounds(position: Position, dimensions: Dimensions): boolean {
  return (
    position.x >= 0 &&
    position.x < dimensions.width &&
    position.y >= 0 &&
    position.y < dimensions.height
  );
}

/**
 * 두 위치가 같은지 확인합니다
 * Check if two positions are equal
 *
 * @param pos1 - 첫 번째 위치
 * @param pos2 - 두 번째 위치
 * @returns 같으면 true
 */
export function positionEqual(pos1: Position, pos2: Position): boolean {
  return pos1.x === pos2.x && pos1.y === pos2.y;
}

/**
 * 두 위치 사이의 맨해튼 거리를 계산합니다
 * Calculate Manhattan distance between two positions
 *
 * @param pos1 - 첫 번째 위치
 * @param pos2 - 두 번째 위치
 * @returns 거리
 *
 * @example
 * manhattanDistance({ x: 0, y: 0 }, { x: 3, y: 4 }) // 7
 */
export function manhattanDistance(pos1: Position, pos2: Position): number {
  return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
}

/**
 * 두 위치 사이의 유클리드 거리를 계산합니다
 * Calculate Euclidean distance between two positions
 *
 * @param pos1 - 첫 번째 위치
 * @param pos2 - 두 번째 위치
 * @returns 거리
 */
export function euclideanDistance(pos1: Position, pos2: Position): number {
  const dx = pos2.x - pos1.x;
  const dy = pos2.y - pos1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * 시간 경과(밀리초)에 따라 선형 보간합니다
 * Linear interpolation between two values
 *
 * @param start - 시작값
 * @param end - 끝값
 * @param t - 진행률 (0-1)
 * @returns 보간된 값
 *
 * @example
 * lerp(0, 100, 0.5) // 50
 * lerp(10, 20, 0.25) // 12.5
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * 값을 가장 가까운 정수로 올림합니다
 * Round a value to the nearest integer
 *
 * @param value - 값
 * @param precision - 소수점 자리수 (기본값: 0)
 * @returns 올림된 값
 *
 * @example
 * round(3.7) // 4
 * round(3.14159, 2) // 3.14
 */
export function round(value: number, precision: number = 0): number {
  const factor = Math.pow(10, precision);
  return Math.round(value * factor) / factor;
}

/**
 * 숫자가 정수인지 확인합니다
 * Check if a number is an integer
 *
 * @param value - 확인할 값
 * @returns 정수면 true
 */
export function isInteger(value: number): boolean {
  return Number.isInteger(value);
}

/**
 * 2개 숫자의 최대공약수를 구합니다
 * Calculate greatest common divisor (GCD)
 *
 * @param a - 첫 번째 숫자
 * @param b - 두 번째 숫자
 * @returns GCD
 */
export function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/**
 * 2개 숫자의 최소공배수를 구합니다
 * Calculate least common multiple (LCM)
 *
 * @param a - 첫 번째 숫자
 * @param b - 두 번째 숫자
 * @returns LCM
 */
export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * 주어진 범위 내의 난수를 반환합니다
 * Generate a random integer between min and max (inclusive)
 *
 * @param min - 최소값
 * @param max - 최대값
 * @returns 난수
 *
 * @example
 * randomInt(1, 10) // 1-10 사이의 난수
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 배열에서 무작위 요소를 반환합니다
 * Pick a random element from an array
 *
 * @param arr - 배열
 * @returns 무작위 요소
 */
export function randomElement<T>(arr: readonly T[]): T {
  if (arr.length === 0) {
    throw new Error('Cannot pick from empty array');
  }
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * 주어진 확률로 참/거짓을 반환합니다
 * Return true with given probability (0-1)
 *
 * @param probability - 확률 (0-1)
 * @returns 난수 결과
 *
 * @example
 * randomChance(0.5) // 50% 확률로 true
 */
export function randomChance(probability: number): boolean {
  return Math.random() < probability;
}

/**
 * 각도를 라디안으로 변환합니다
 * Convert degrees to radians
 *
 * @param degrees - 도(degree)
 * @returns 라디안
 */
export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * 라디안을 각도로 변환합니다
 * Convert radians to degrees
 *
 * @param radians - 라디안
 * @returns 도(degree)
 */
export function radiansToDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}

/**
 * 두 수를 곱하고 정수로 변환합니다
 * Multiply two numbers and ensure integer result
 *
 * @param a - 첫 번째 숫자
 * @param b - 두 번째 숫자
 * @returns 곱한 결과 (정수)
 */
export function multiplyInt(a: number, b: number): number {
  return Math.floor(a * b);
}

/**
 * 두 수를 나누고 정수로 변환합니다 (floor division)
 * Divide two numbers with floor division
 *
 * @param a - 첫 번째 숫자
 * @param b - 두 번째 숫자
 * @returns 나눈 결과 (정수)
 */
export function divideInt(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return Math.floor(a / b);
}

/**
 * 0부터 n-1까지의 배열을 생성합니다
 * Create an array of numbers from 0 to n-1
 *
 * @param n - 배열 길이
 * @returns 숫자 배열
 *
 * @example
 * range(5) // [0, 1, 2, 3, 4]
 */
export function range(n: number): ReadonlyArray<number> {
  return Array.from({ length: n }, (_, i) => i);
}

/**
 * 배열의 모든 요소가 조건을 만족하는지 확인합니다
 * Check if all elements in array satisfy condition
 *
 * @param arr - 배열
 * @param predicate - 조건 함수
 * @returns 모두 만족하면 true
 */
export function all<T>(arr: readonly T[], predicate: (item: T) => boolean): boolean {
  return arr.every(predicate);
}

/**
 * 배열의 요소 중 조건을 만족하는 것이 하나라도 있는지 확인합니다
 * Check if any element in array satisfies condition
 *
 * @param arr - 배열
 * @param predicate - 조건 함수
 * @returns 하나라도 만족하면 true
 */
export function any<T>(arr: readonly T[], predicate: (item: T) => boolean): boolean {
  return arr.some(predicate);
}

/**
 * 두 범위가 겹치는지 확인합니다
 * Check if two ranges overlap
 *
 * @param min1 - 첫 번째 범위 최소값
 * @param max1 - 첫 번째 범위 최대값
 * @param min2 - 두 번째 범위 최소값
 * @param max2 - 두 번째 범위 최대값
 * @returns 겹치면 true
 */
export function rangesOverlap(min1: number, max1: number, min2: number, max2: number): boolean {
  return min1 < max2 && min2 < max1;
}
