import { ISpaceActor } from "./ISpaceActor";

export interface HeroCoreKinematics {
  outerRotation: { x: number; y: number };
  innerScale: number;
  ring1Rotation: { x: number; z: number };
  ring2Rotation: { y: number; z: number };
}

/**
 * HeroCoreActor
 * Encapsulates the kinematic calculations and harmonic behavior of the Hero Core.
 * Follows the Single Responsibility Principle by decoupling math from React rendering.
 */
export class HeroCoreActor implements ISpaceActor {
  private readonly pulseSpeed: number;
  private readonly pulseAmplitude: number;
  private readonly outerSpeedX: number;
  private readonly outerSpeedY: number;

  constructor(
    pulseSpeed = 2.0,
    pulseAmplitude = 0.08,
    outerSpeedX = 0.2,
    outerSpeedY = 0.3
  ) {
    this.pulseSpeed = pulseSpeed;
    this.pulseAmplitude = pulseAmplitude;
    this.outerSpeedX = outerSpeedX;
    this.outerSpeedY = outerSpeedY;
  }

  public update(time: number, delta: number): void {
    void time;
    void delta;
    // Can be used for stateful updates or physics integration
  }

  public computeKinematics(time: number): HeroCoreKinematics {
    return {
      outerRotation: {
        x: time * this.outerSpeedX,
        y: time * this.outerSpeedY,
      },
      innerScale: 1 + Math.sin(time * this.pulseSpeed) * this.pulseAmplitude,
      ring1Rotation: {
        x: Math.PI / 3 + Math.sin(time * 0.5) * 0.1,
        z: time * 0.4,
      },
      ring2Rotation: {
        y: Math.PI / 4 + Math.cos(time * 0.5) * 0.1,
        z: -time * 0.35,
      },
    };
  }
}
