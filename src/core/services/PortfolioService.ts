import { Project } from "../domain/entities/Project";
import { IProjectRepository } from "../domain/repositories/IProjectRepository";
import { StaticProjectRepository } from "../infrastructure/repositories/StaticProjectRepository";
import { getProjectWithFallback } from "@/data/portfolioData";

/**
 * Portfolio Domain Service
 * Encapsulates domain operations, aggregations, and business logic.
 */
export class PortfolioService {
  private static instance: PortfolioService;
  private readonly projectRepo: IProjectRepository;

  constructor(projectRepo?: IProjectRepository) {
    this.projectRepo = projectRepo ?? new StaticProjectRepository();
  }

  /**
   * Singleton accessor for global access
   */
  public static getInstance(): PortfolioService {
    if (!PortfolioService.instance) {
      PortfolioService.instance = new PortfolioService();
    }
    return PortfolioService.instance;
  }

  public getAllProjects(): readonly Project[] {
    return this.projectRepo.findAll();
  }

  public getProject(id: string): Project {
    const found = this.projectRepo.findById(id);
    if (found) return found;

    // Use fallback dummy generator if id is not found
    const fallbackRaw = getProjectWithFallback(id);
    return new Project(fallbackRaw);
  }

  public getAllProjectIds(): readonly string[] {
    return this.projectRepo.getIds();
  }

  public getTotalMetricStats(): {
    totalProjects: number;
    totalTroubleshootingCases: number;
  } {
    const all = this.getAllProjects();
    const totalTroubleshooting = all.reduce(
      (acc, p) => acc + p.getTroubleshootingCasesCount(),
      0
    );

    return {
      totalProjects: all.length,
      totalTroubleshootingCases: totalTroubleshooting,
    };
  }
}
