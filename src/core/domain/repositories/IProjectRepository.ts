import { Project } from "../entities/Project";

/**
 * Project Repository Interface
 * Defines data access contract decoupled from data source implementations.
 */
export interface IProjectRepository {
  findAll(): readonly Project[];
  findById(id: string): Project | undefined;
  findByTag(tag: string): readonly Project[];
  getIds(): readonly string[];
}
