/**
 * Scoring 시스템
 * 게임 점수 계산
 */

/**
 * Scoring 시스템
 * 다양한 게임 이벤트에 대한 점수를 계산합니다.
 */
export class Scoring {
  /**
   * 클리어된 라인 개수에 따른 기본 점수
   * 레벨 1 기준
   */
  private static readonly LINE_SCORES = [40, 100, 300, 1200];

  /**
   * 라인 클리어 점수를 계산합니다
   *
   * @param lineCount - 클리어된 라인 개수
   * @param level - 현재 레벨
   * @returns 계산된 점수
   */
  static calculateLineScore(lineCount: number, level: number): number {
    // 0줄 또는 5줄 이상은 처리하지 않음
    if (lineCount <= 0 || lineCount > 4) {
      return 0;
    }

    // 기본 점수 (1줄: 40, 2줄: 100, 3줄: 300, 4줄: 1200)
    const baseScore = this.LINE_SCORES[lineCount - 1];

    // 레벨 배수 적용
    const multiplier = this.getScoreMultiplier(level);

    return Math.floor(baseScore * multiplier);
  }

  /**
   * 소프트 드롭 점수를 계산합니다
   * 내린 칸당 1점
   *
   * @param dropDistance - 내린 거리 (칸 수)
   * @returns 계산된 점수
   */
  static calculateSoftDropScore(dropDistance: number): number {
    return Math.max(0, dropDistance);
  }

  /**
   * 하드 드롭 점수를 계산합니다
   * 내린 칸당 2점
   *
   * @param dropDistance - 내린 거리 (칸 수)
   * @returns 계산된 점수
   */
  static calculateHardDropScore(dropDistance: number): number {
    return Math.max(0, dropDistance * 2);
  }

  /**
   * 총 점수를 계산합니다
   *
   * @param lineScore - 라인 클리어 점수
   * @param softDropScore - 소프트 드롭 점수
   * @param hardDropScore - 하드 드롭 점수
   * @returns 총 점수
   */
  static calculateTotalScore(
    lineScore: number,
    softDropScore: number,
    hardDropScore: number,
  ): number {
    return lineScore + softDropScore + hardDropScore;
  }

  /**
   * 레벨에 따른 점수 배수를 반환합니다
   *
   * @param level - 현재 레벨
   * @returns 점수 배수 (1.0 이상)
   */
  static getScoreMultiplier(level: number): number {
    // 레벨별 배수: 레벨 1은 1.0배, 레벨 30은 약 3배
    return 1 + (level - 1) * 0.07;
  }

  /**
   * 새로운 점수가 최고 점수인지 확인합니다
   *
   * @param newScore - 새로운 점수
   * @param highScore - 현재 최고 점수
   * @returns 새로운 점수가 더 높으면 true
   */
  static isNewHighScore(newScore: number, highScore: number): boolean {
    return newScore > highScore;
  }

  /**
   * 점수를 포맷팅합니다
   *
   * @param score - 점수
   * @returns 포맷팅된 점수 문자열
   */
  static formatScore(score: number): string {
    return score.toString();
  }

  /**
   * 레벨업 보너스 점수를 계산합니다
   *
   * @param level - 레벨업한 레벨
   * @returns 보너스 점수
   */
  static calculateLevelUpBonus(level: number): number {
    // 레벨마다 500점씩 보너스
    return level * 500;
  }

  /**
   * 기본 라인 클리어 점수 배열을 반환합니다
   *
   * @returns [1줄 점수, 2줄 점수, 3줄 점수, 4줄 점수]
   */
  static getLineClearScores(): number[] {
    return [...this.LINE_SCORES];
  }

  /**
   * 점수 등급을 반환합니다 (점수 범위에 따른 등급)
   *
   * @param score - 점수
   * @returns 등급 (Bronze, Silver, Gold, Platinum, Diamond)
   */
  static getScoreRank(score: number): string {
    if (score < 1000) return 'Bronze';
    if (score < 5000) return 'Silver';
    if (score < 10000) return 'Gold';
    if (score < 50000) return 'Platinum';
    return 'Diamond';
  }

  /**
   * 연속 라인 클리어 콤보 점수를 계산합니다
   *
   * @param comboCount - 연속 클리어 횟수
   * @returns 콤보 보너스 배수 (1.0 이상)
   */
  static getComboMultiplier(comboCount: number): number {
    // 연속 클리어할 때마다 배수 증가
    return 1 + Math.min(comboCount - 1, 10) * 0.1; // 최대 2배
  }

  /**
   * Back-to-back (4줄 연속 클리어) 보너스
   *
   * @param isBackToBack - Back-to-back 여부
   * @returns 보너스 배수
   */
  static getBackToBackMultiplier(isBackToBack: boolean): number {
    return isBackToBack ? 1.5 : 1.0;
  }
}
