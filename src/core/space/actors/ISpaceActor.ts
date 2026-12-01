/**
 * Space Actor Interface
 * Defines the contract for all 3D entities in the cosmic space.
 */
export interface ISpaceActor {
  update(time: number, delta: number): void;
}
