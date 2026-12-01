import { ISpaceActor } from "./ISpaceActor";

export interface CardKinematics {
  positionY: number;
  targetRotY: number;
  targetScale: number;
}

/**
 * ProjectCardActor
 * Encapsulates the 3D physics, hover dynamics, and floating oscillation of project monoliths.
 */
export class ProjectCardActor implements ISpaceActor {
  private readonly baseY: number;
  private readonly index: number;
  private readonly isLeftSide: boolean;
  private isHovered: boolean = false;

  constructor(baseY: number, index: number, isLeftSide: boolean) {
    this.baseY = baseY;
    this.index = index;
    this.isLeftSide = isLeftSide;
  }

  public setHover(hovered: boolean): void {
    this.isHovered = hovered;
  }

  public update(time: number, delta: number): void {
    void time;
    void delta;
    // Lifecycle update hook
  }

  public computeKinematics(time: number): CardKinematics {
    // 1. Floating vertical harmonic motion
    const positionY = this.baseY + Math.sin(time * 1.2 + this.index) * 0.2;

    // 2. Hover rotational angle and scale
    const targetRotY = this.isHovered
      ? this.isLeftSide
        ? -0.2
        : 0.2
      : this.isLeftSide
      ? -0.1
      : 0.1;

    const targetScale = this.isHovered ? 1.08 : 1.0;

    return {
      positionY,
      targetRotY,
      targetScale,
    };
  }
}
