export interface ProjectMetric {
  label: string;
  value: string;
  desc: string;
}

export interface DetailedFeature {
  title: string;
  subtitle: string;
  description: string;
  troubleshooting: string;
  imagePlaceholderText: string;
}

export interface CategorizedTech {
  category: string;
  items: string[];
}

export interface ProjectDataProps {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  period: string;
  color: string;
  githubUrl: string;
  liveDemoUrl?: string;
  oneLineSummary: string;
  overview: string;
  problemAndMotivation: string;
  userScenario: string;
  myRole: string;
  roleTitle: string;
  contributions: string[];
  techStack: string[];
  techStackCategorized: CategorizedTech[];
  keyFeatures: string[];
  featuresDetailed: DetailedFeature[];
  whatILearned: string;
  architectureDesc: string;
  metrics: ProjectMetric[];
  outcomes: string[];
}

/**
 * Project Domain Entity
 * Encapsulates project state and domain behaviors according to OOP principles.
 */
export class Project {
  private readonly props: ProjectDataProps;

  constructor(props: ProjectDataProps) {
    this.validate(props);
    this.props = Object.freeze({ ...props });
  }

  private validate(props: ProjectDataProps): void {
    if (!props.id || props.id.trim().length === 0) {
      throw new Error("Project ID must not be empty.");
    }
    if (!props.title || props.title.trim().length === 0) {
      throw new Error("Project title must not be empty.");
    }
  }

  // Getters for encapsulated properties
  public get id(): string {
    return this.props.id;
  }

  public get title(): string {
    return this.props.title;
  }

  public get subtitle(): string {
    return this.props.subtitle;
  }

  public get tag(): string {
    return this.props.tag;
  }

  public get period(): string {
    return this.props.period;
  }

  public get color(): string {
    return this.props.color;
  }

  public get githubUrl(): string {
    return this.props.githubUrl;
  }

  public get liveDemoUrl(): string | undefined {
    return this.props.liveDemoUrl;
  }

  public get oneLineSummary(): string {
    return this.props.oneLineSummary;
  }

  public get overview(): string {
    return this.props.overview;
  }

  public get problemAndMotivation(): string {
    return this.props.problemAndMotivation;
  }

  public get userScenario(): string {
    return this.props.userScenario;
  }

  public get myRole(): string {
    return this.props.myRole;
  }

  public get roleTitle(): string {
    return this.props.roleTitle;
  }

  public get contributions(): readonly string[] {
    return this.props.contributions;
  }

  public get techStack(): readonly string[] {
    return this.props.techStack;
  }

  public get techStackCategorized(): readonly CategorizedTech[] {
    return this.props.techStackCategorized;
  }

  public get keyFeatures(): readonly string[] {
    return this.props.keyFeatures;
  }

  public get featuresDetailed(): readonly DetailedFeature[] {
    return this.props.featuresDetailed;
  }

  public get whatILearned(): string {
    return this.props.whatILearned;
  }

  public get architectureDesc(): string {
    return this.props.architectureDesc;
  }

  public get metrics(): readonly ProjectMetric[] {
    return this.props.metrics;
  }

  public get outcomes(): readonly string[] {
    return this.props.outcomes;
  }

  // Domain behavior methods (OOP)
  public hasLiveDemo(): boolean {
    return Boolean(this.props.liveDemoUrl && this.props.liveDemoUrl !== this.props.githubUrl);
  }

  public containsTech(techName: string): boolean {
    return this.props.techStack.some((t) => t.toLowerCase().includes(techName.toLowerCase()));
  }

  public getTroubleshootingCasesCount(): number {
    return this.props.featuresDetailed.filter((f) => f.troubleshooting.length > 0).length;
  }

  public getSummaryBadge(): string {
    return `[${this.props.tag}] ${this.props.title} (${this.props.period})`;
  }

  /**
   * Serializes the entity to a Plain Old JavaScript Object DTO
   * for safe transfer across React Server Component boundaries.
   */
  public toDTO(): ProjectDataProps {
    return { ...this.props };
  }
}
