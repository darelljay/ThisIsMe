import { Project, type ProjectDataProps } from "../models/Project";

export type SortOrder = "default" | "latest" | "oldest" | "title";

/**
 * PortfolioManager
 * Manages a collection of Project entities: registration, duplicate ID checks,
 * keyword search, sorting, and resetting back to the full registered list.
 */
export class PortfolioManager {
  private readonly projects: Project[] = [];
  private viewProjects: Project[] = [];
  private readonly projectIds: Set<string> = new Set();

  constructor(initialProjects: readonly (Project | ProjectDataProps)[] = []) {
    for (const item of initialProjects) {
      this.register(item);
    }
  }

  public hasId(id: string): boolean {
    return this.projectIds.has(id.trim());
  }

  /**
   * Registers a new Project after validating fields and preventing duplicate IDs.
   */
  public register(input: Project | ProjectDataProps): Project {
    const project = input instanceof Project ? input : new Project(input);

    if (this.hasId(project.id)) {
      throw new Error(`중복된 프로젝트 ID는 등록할 수 없습니다: "${project.id}"`);
    }

    this.projectIds.add(project.id);
    this.projects.push(project);
    this.viewProjects.push(project);
    return project;
  }

  /**
   * Returns all registered projects in their original registration order.
   */
  public getAll(): Project[] {
    return [...this.projects];
  }

  /**
   * Returns the current working list (reflecting active search and sort state).
   */
  public getCurrentList(): Project[] {
    return [...this.viewProjects];
  }

  public getById(id: string): Project | undefined {
    const normalized = id.trim();
    return this.projects.find((project) => project.id === normalized);
  }

  public getIds(): string[] {
    return this.projects.map((project) => project.id);
  }

  /**
   * Searches registered projects by keyword (title, subtitle, tag, overview, or techStack).
   * Empty query restores the full list.
   */
  public search(query: string): Project[] {
    const normalized = query.trim();
    if (normalized.length === 0) {
      this.viewProjects = [...this.projects];
      return this.getCurrentList();
    }

    this.viewProjects = this.projects.filter((project) =>
      project.matchesQuery(normalized)
    );
    return this.getCurrentList();
  }

  /**
   * Sorts the current working list by the specified order.
   */
  public sort(order: SortOrder = "latest"): Project[] {
    if (order === "default") {
      const visibleIds = new Set(this.viewProjects.map((project) => project.id));
      this.viewProjects = this.projects.filter((project) =>
        visibleIds.has(project.id)
      );
      return this.getCurrentList();
    }

    const sorted = [...this.viewProjects].sort((a, b) => {
      if (order === "latest") {
        return b.getSortScore() - a.getSortScore();
      }
      if (order === "oldest") {
        return a.getSortScore() - b.getSortScore();
      }
      return a.title.localeCompare(b.title, "ko");
    });

    this.viewProjects = sorted;
    return this.getCurrentList();
  }

  public sortByLatest(): Project[] {
    return this.sort("latest");
  }

  public sortByOldest(): Project[] {
    return this.sort("oldest");
  }

  /**
   * Resets search filters and sorting, returning the full registered list.
   */
  public reset(): Project[] {
    this.viewProjects = [...this.projects];
    return this.getCurrentList();
  }

  public getCount(): number {
    return this.viewProjects.length;
  }

  public getTotalCount(): number {
    return this.projects.length;
  }
}
