import { Project } from "../../domain/entities/Project";
import { IProjectRepository } from "../../domain/repositories/IProjectRepository";
import { PROJECTS } from "@/data/portfolioData";

/**
 * Static In-Memory Project Repository Implementation
 * Adheres to IProjectRepository interface.
 */
export class StaticProjectRepository implements IProjectRepository {
  private readonly projectEntities: Map<string, Project>;

  constructor() {
    this.projectEntities = new Map<string, Project>();
    for (const rawProj of PROJECTS) {
      const entity = new Project(rawProj);
      this.projectEntities.set(entity.id, entity);
    }
  }

  public findAll(): readonly Project[] {
    return Array.from(this.projectEntities.values());
  }

  public findById(id: string): Project | undefined {
    return this.projectEntities.get(id);
  }

  public findByTag(tag: string): readonly Project[] {
    return this.findAll().filter(
      (p) => p.tag.toLowerCase() === tag.toLowerCase()
    );
  }

  public getIds(): readonly string[] {
    return Array.from(this.projectEntities.keys());
  }
}
