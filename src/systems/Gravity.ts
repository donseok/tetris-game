/**
 * Gravity 시스템
 * 블록의 자동 낙하(중력) 관리
 */

/**
 * Gravity 시스템
 * 레벨에 따른 중력 속도 계산 및 관리
 */
export class Gravity {
  /**
   * 레벨 1의 기본 중력 속도 (밀리초 단위)
   * NES 테트리스 기준: 약 1000ms
   */
  private static readonly BASE_GRAVITY_SPEED_MS = 1000;

  /**
   * 최소 중력 속도 (밀리초 단위)
   * 최대 속도 제한
   */
  private static readonly MIN_GRAVITY_SPEED_MS = 50;

  /**
   * 최대 레벨
   */
  private static readonly MAX_LEVEL = 30;

  /**
   * 레벨에 따른 중력 속도를 반환합니다 (밀리초 단위)
   *
   * @param level - 현재 레벨 (1-30)
   * @returns 중력 속도 (밀리초) - 낮을수록 빠름
   */
  static getGravitySpeed(level: number): number {
    const normalizedLevel = this.normalizeLevel(level);

    // 레벨이 높을수록 속도가 빨라짐 (밀리초가 낮아짐)
    // 레벨 1: 1000ms, 레벨 30: ~50ms
    // 각 레벨마다 5% 더 빨라짐 (0.95^(level-1))
    const speed = this.BASE_GRAVITY_SPEED_MS * Math.pow(0.95, normalizedLevel - 1);

    return Math.max(speed, this.MIN_GRAVITY_SPEED_MS);
  }

  /**
   * 중력을 적용할 시간이 되었는지 확인합니다
   *
   * @param lastGravityTime - 마지막 중력 적용 시간
   * @param gravitySpeed - 중력 속도 (밀리초)
   * @returns 중력을 적용할 시간이 되었으면 true
   */
  static shouldApplyGravity(lastGravityTime: number, gravitySpeed: number): boolean {
    const now = Date.now();
    return now - lastGravityTime >= gravitySpeed;
  }

  /**
   * 다음 중력 적용까지 남은 프레임을 계산합니다
   *
   * @param lastGravityTime - 마지막 중력 적용 시간
   * @param gravitySpeed - 중력 속도 (밀리초)
   * @param framerate - 게임 프레임레이트 (기본 60)
   * @returns 남은 프레임 수
   */
  static getFramesUntilGravity(
    lastGravityTime: number,
    gravitySpeed: number,
    framerate: number = 60,
  ): number {
    const now = Date.now();
    const elapsed = now - lastGravityTime;
    const remaining = gravitySpeed - elapsed;

    if (remaining <= 0) {
      return 0;
    }

    const frameTime = 1000 / framerate; // ms per frame
    return Math.ceil(remaining / frameTime);
  }

  /**
   * 레벨에 따른 중력 속도를 밀리초로 반환합니다
   *
   * @param level - 현재 레벨
   * @returns 중력 속도 (밀리초)
   */
  static getGravitySpeedMs(level: number): number {
    return this.getGravitySpeed(level);
  }

  /**
   * 레벨에 따른 초당 낙하 속도를 반환합니다
   *
   * @param level - 현재 레벨
   * @returns 초당 낙하 칸 수
   */
  static getGravitySpeedPerSecond(level: number): number {
    const speedMs = this.getGravitySpeed(level);
    return 1000 / speedMs; // cells per second
  }

  /**
   * 중력 타이머를 리셋합니다
   *
   * @returns 현재 시간
   */
  static resetGravityTimer(): number {
    return Date.now();
  }

  /**
   * Lock-down 지연 시간을 계산합니다
   * 피스가 바닥에 닿은 후 얼마나 기다릴 수 있는지
   *
   * @param level - 현재 레벨
   * @returns Lock-down 지연 시간 (밀리초)
   */
  static calculateLockDownDelay(level: number): number {
    // 기본 lock-down: 500ms ~ 200ms (레벨에 따라)
    const normalizedLevel = this.normalizeLevel(level);
    const baseDelay = 500;
    const minDelay = 200;

    const delay = baseDelay - (normalizedLevel - 1) * 10;
    return Math.max(delay, minDelay);
  }

  /**
   * 레벨이 너무 높은지 확인합니다
   *
   * @param level - 확인할 레벨
   * @returns 레벨이 너무 높으면 true
   */
  static isLevelTooHigh(level: number): boolean {
    return level > this.MAX_LEVEL;
  }

  /**
   * 레벨을 정규화합니다 (유효한 범위로 조정)
   *
   * @param level - 입력 레벨
   * @returns 정규화된 레벨 (1-30)
   */
  static normalizeLevel(level: number): number {
    if (level < 1) {
      return 1;
    }
    if (level > this.MAX_LEVEL) {
      return this.MAX_LEVEL;
    }
    return Math.floor(level);
  }

  /**
   * 레벨 0부터 30까지의 속도 진행을 반환합니다
   *
   * @returns 각 레벨의 중력 속도 배열 (밀리초)
   */
  static getSpeedProgression(): number[] {
    const progression: number[] = [];

    for (let level = 1; level <= this.MAX_LEVEL; level++) {
      progression.push(this.getGravitySpeed(level));
    }

    return progression;
  }

  /**
   * 게임 오버를 피하기 위한 자동 가속 속도를 반환합니다
   * (선택적 기능)
   *
   * @param elapsedGameTime - 게임 진행 시간 (초)
   * @returns 자동 가속 배수 (1.0 이상)
   */
  static getAutoDasAcceleration(elapsedGameTime: number): number {
    // 1분마다 5% 빠르게
    return 1 + Math.floor(elapsedGameTime / 60) * 0.05;
  }

  /**
   * 두 레벨 사이의 속도 차이를 계산합니다
   *
   * @param level1 - 첫 번째 레벨
   * @param level2 - 두 번째 레벨
   * @returns 속도 차이 (밀리초)
   */
  static getSpeedDifference(level1: number, level2: number): number {
    const speed1 = this.getGravitySpeed(level1);
    const speed2 = this.getGravitySpeed(level2);

    return Math.abs(speed1 - speed2);
  }
}
