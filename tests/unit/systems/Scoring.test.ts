/**
 * Systems 계층 - Scoring.test.ts 테스트
 * 점수 계산 시스템의 단위 테스트
 */

import { Scoring } from '@systems/Scoring';

describe('Scoring 시스템', () => {
  describe('calculateLineScore()', () => {
    test('1줄 클리어는 40점이어야 함', () => {
      const score = Scoring.calculateLineScore(1, 1);
      expect(score).toBe(40);
    });

    test('2줄 클리어는 100점이어야 함', () => {
      const score = Scoring.calculateLineScore(2, 1);
      expect(score).toBe(100);
    });

    test('3줄 클리어는 300점이어야 함', () => {
      const score = Scoring.calculateLineScore(3, 1);
      expect(score).toBe(300);
    });

    test('4줄 클리어(테트리스)는 1200점이어야 함', () => {
      const score = Scoring.calculateLineScore(4, 1);
      expect(score).toBe(1200);
    });

    test('레벨이 올라가면 점수가 증가해야 함', () => {
      const score1 = Scoring.calculateLineScore(1, 1);
      const score2 = Scoring.calculateLineScore(1, 2);
      const score5 = Scoring.calculateLineScore(1, 5);

      expect(score2).toBeGreaterThan(score1);
      expect(score5).toBeGreaterThan(score2);
    });

    test('4줄 클리어 점수는 다른 라인보다 훨씬 높아야 함', () => {
      const single = Scoring.calculateLineScore(1, 1);
      const double = Scoring.calculateLineScore(2, 1);
      const triple = Scoring.calculateLineScore(3, 1);
      const tetris = Scoring.calculateLineScore(4, 1);

      expect(tetris).toBeGreaterThan(triple);
      expect(tetris).toBeGreaterThan(double);
      expect(tetris).toBeGreaterThan(single);
    });

    test('0줄은 0점이어야 함', () => {
      const score = Scoring.calculateLineScore(0, 1);
      expect(score).toBe(0);
    });

    test('5줄 이상은 4줄로 계산해야 함 (테트리스 최대)', () => {
      const score4 = Scoring.calculateLineScore(4, 1);
      const score5 = Scoring.calculateLineScore(5, 1);

      expect(score5).toBeLessThanOrEqual(score4);
    });
  });

  describe('calculateSoftDropScore()', () => {
    test('소프트 드롭 점수는 내린 칸당 1점이어야 함', () => {
      const score = Scoring.calculateSoftDropScore(5);
      expect(score).toBe(5);
    });

    test('0칸은 0점이어야 함', () => {
      const score = Scoring.calculateSoftDropScore(0);
      expect(score).toBe(0);
    });

    test('많이 내릴수록 더 많은 점수를 받아야 함', () => {
      const score1 = Scoring.calculateSoftDropScore(1);
      const score5 = Scoring.calculateSoftDropScore(5);
      const score10 = Scoring.calculateSoftDropScore(10);

      expect(score5).toBeGreaterThan(score1);
      expect(score10).toBeGreaterThan(score5);
    });
  });

  describe('calculateHardDropScore()', () => {
    test('하드 드롭 점수는 내린 칸당 2점이어야 함', () => {
      const score = Scoring.calculateHardDropScore(5);
      expect(score).toBe(10);
    });

    test('0칸은 0점이어야 함', () => {
      const score = Scoring.calculateHardDropScore(0);
      expect(score).toBe(0);
    });

    test('하드 드롭이 소프트 드롭보다 더 많은 점수를 주어야 함', () => {
      const dropDistance = 10;
      const softScore = Scoring.calculateSoftDropScore(dropDistance);
      const hardScore = Scoring.calculateHardDropScore(dropDistance);

      expect(hardScore).toBeGreaterThan(softScore);
    });
  });

  describe('calculateTotalScore()', () => {
    test('라인 점수와 드롭 점수를 합산해야 함', () => {
      const lineScore = Scoring.calculateLineScore(2, 1);
      const softScore = Scoring.calculateSoftDropScore(5);

      const total = Scoring.calculateTotalScore(lineScore, softScore, 0);

      expect(total).toBe(lineScore + softScore);
    });

    test('라인 클리어 + 소프트 드롭 계산', () => {
      const lineScore = Scoring.calculateLineScore(3, 1);
      const softScore = Scoring.calculateSoftDropScore(10);

      const total = Scoring.calculateTotalScore(lineScore, softScore, 0);

      expect(total).toBe(lineScore + softScore);
    });

    test('하드 드롭과 라인 클리어 조합', () => {
      const lineScore = Scoring.calculateLineScore(1, 1);
      const hardScore = Scoring.calculateHardDropScore(20);

      const total = Scoring.calculateTotalScore(lineScore, 0, hardScore);

      expect(total).toBe(lineScore + hardScore);
    });
  });

  describe('getScoreMultiplier()', () => {
    test('레벨 1은 1배 배수여야 함', () => {
      const multiplier = Scoring.getScoreMultiplier(1);
      expect(multiplier).toBe(1);
    });

    test('레벨이 높을수록 배수가 커야 함', () => {
      const mult1 = Scoring.getScoreMultiplier(1);
      const mult5 = Scoring.getScoreMultiplier(5);
      const mult10 = Scoring.getScoreMultiplier(10);

      expect(mult5).toBeGreaterThan(mult1);
      expect(mult10).toBeGreaterThan(mult5);
    });

    test('최대 레벨(30)도 계산 가능해야 함', () => {
      const multiplier = Scoring.getScoreMultiplier(30);
      expect(multiplier).toBeGreaterThan(1);
    });
  });

  describe('isNewHighScore()', () => {
    test('새로운 점수가 최고 점수보다 높으면 true', () => {
      const result = Scoring.isNewHighScore(1000, 500);
      expect(result).toBe(true);
    });

    test('새로운 점수가 최고 점수보다 낮으면 false', () => {
      const result = Scoring.isNewHighScore(300, 500);
      expect(result).toBe(false);
    });

    test('같은 점수면 false', () => {
      const result = Scoring.isNewHighScore(500, 500);
      expect(result).toBe(false);
    });
  });

  describe('formatScore()', () => {
    test('점수를 문자열로 포맷팅해야 함', () => {
      const formatted = Scoring.formatScore(12345);
      expect(typeof formatted).toBe('string');
      expect(formatted).toContain('12345');
    });

    test('큰 수도 포맷팅 가능해야 함', () => {
      const formatted = Scoring.formatScore(999999);
      expect(typeof formatted).toBe('string');
    });

    test('0도 포맷팅 가능해야 함', () => {
      const formatted = Scoring.formatScore(0);
      expect(formatted).toBe('0');
    });
  });

  describe('calculateLevelUpBonus()', () => {
    test('레벨업 시 보너스 점수를 받아야 함', () => {
      const bonus = Scoring.calculateLevelUpBonus(5);
      expect(bonus).toBeGreaterThan(0);
    });

    test('높은 레벨일수록 보너스가 커야 함', () => {
      const bonus1 = Scoring.calculateLevelUpBonus(1);
      const bonus5 = Scoring.calculateLevelUpBonus(5);
      const bonus10 = Scoring.calculateLevelUpBonus(10);

      expect(bonus5).toBeGreaterThan(bonus1);
      expect(bonus10).toBeGreaterThan(bonus5);
    });
  });

  describe('getLineClearScores()', () => {
    test('기본 라인 클리어 점수 배열을 반환해야 함', () => {
      const scores = Scoring.getLineClearScores();

      expect(scores).toHaveLength(4); // 1줄, 2줄, 3줄, 4줄
      expect(scores[0]).toBeLessThan(scores[1]); // 점진적 증가
      expect(scores[1]).toBeLessThan(scores[2]);
      expect(scores[2]).toBeLessThan(scores[3]); // 4줄이 가장 높음
    });
  });
});
