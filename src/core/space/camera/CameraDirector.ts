import * as THREE from "three";

export interface CameraPose {
  position: { x: number; y: number; z: number };
  lookAt: { x: number; y: number; z: number };
}

/**
 * CameraDirector
 * Object-oriented controller responsible for cinematic camera trajectories,
 * damping kinematics, and mouse parallax calculations in 3D space.
 */
export class CameraDirector {
  private readonly startZ: number;
  private readonly totalDepth: number;
  private readonly dampingFactor: number;

  constructor(startZ = 5, totalDepth = 135, dampingFactor = 3) {
    this.startZ = startZ;
    this.totalDepth = totalDepth;
    this.dampingFactor = dampingFactor;
  }

  /**
   * Computes the next damped position and lookAt target for the camera.
   */
  public step(
    currentPos: THREE.Vector3,
    scrollProgress: number,
    mouseX: number,
    mouseY: number,
    delta: number
  ): CameraPose {
    // 1. Target Z based on scroll trajectory
    const targetZ = this.startZ - scrollProgress * this.totalDepth;

    // 2. Target X & Y with mouse parallax and trajectory curvature
    const targetX = mouseX * 0.8 + Math.sin(scrollProgress * Math.PI * 2) * 0.4;
    const targetY = mouseY * 0.6;

    // 3. Apply frame-rate independent exponential damping
    const nextZ = THREE.MathUtils.damp(
      currentPos.z,
      targetZ,
      this.dampingFactor,
      delta
    );
    const nextX = THREE.MathUtils.damp(
      currentPos.x,
      targetX,
      this.dampingFactor,
      delta
    );
    const nextY = THREE.MathUtils.damp(
      currentPos.y,
      targetY,
      this.dampingFactor,
      delta
    );

    // 4. Calculate lookAt target slightly ahead along the travel path
    return {
      position: { x: nextX, y: nextY, z: nextZ },
      lookAt: {
        x: targetX * 0.2,
        y: targetY * 0.2,
        z: nextZ - 15,
      },
    };
  }
}
