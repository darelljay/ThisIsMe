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
  imageUrl?: string;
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

export type ProjectItem = ProjectDataProps;

/**
 * Project Domain Class
 * Encapsulates a single portfolio project's data, enforces required-field validation,
 * and provides domain queries for search matching and chronological sorting.
 */
export class Project {
  private readonly props: ProjectDataProps;

  constructor(props: ProjectDataProps) {
    this.validate(props);

    const normalizedTechStack = Object.freeze(
      props.techStack.map((tech) => tech.trim())
    ) as string[];

    this.props = Object.freeze({
      ...props,
      id: props.id.trim(),
      title: props.title.trim(),
      subtitle: props.subtitle.trim(),
      tag: props.tag.trim(),
      period: props.period.trim(),
      color: props.color.trim(),
      githubUrl: props.githubUrl.trim(),
      overview: props.overview.trim(),
      techStack: normalizedTechStack,
      contributions: Object.freeze([...props.contributions]) as string[],
      techStackCategorized: Object.freeze(
        props.techStackCategorized.map((cat) => ({
          category: cat.category,
          items: [...cat.items],
        }))
      ) as CategorizedTech[],
      keyFeatures: Object.freeze([...props.keyFeatures]) as string[],
      featuresDetailed: Object.freeze(
        props.featuresDetailed.map((feature) => ({ ...feature }))
      ) as DetailedFeature[],
      metrics: Object.freeze(
        props.metrics.map((metric) => ({ ...metric }))
      ) as ProjectMetric[],
      outcomes: Object.freeze([...props.outcomes]) as string[],
    });
  }

  private validate(props: ProjectDataProps): void {
    if (!props || typeof props !== "object") {
      throw new Error("유효하지 않은 프로젝트 데이터입니다.");
    }

    const requiredFields: Array<{ key: keyof ProjectDataProps; label: string }> = [
      { key: "id", label: "프로젝트 ID" },
      { key: "title", label: "프로젝트 제목" },
      { key: "subtitle", label: "프로젝트 부제목" },
      { key: "tag", label: "프로젝트 태그" },
      { key: "period", label: "프로젝트 기간" },
      { key: "color", label: "프로젝트 색상" },
      { key: "githubUrl", label: "GitHub URL" },
      { key: "overview", label: "프로젝트 개요" },
    ];

    for (const field of requiredFields) {
      const value = props[field.key];
      if (typeof value !== "string" || value.trim().length === 0) {
        throw new Error(`${field.label}(${String(field.key)})는 필수 입력 항목입니다.`);
      }
    }

    if (!/^https?:\/\/.+/.test(props.githubUrl.trim())) {
      throw new Error("GitHub URL은 http:// 또는 https://로 시작해야 합니다.");
    }

    if (
      !Array.isArray(props.techStack) ||
      props.techStack.length === 0 ||
      props.techStack.some((tech) => typeof tech !== "string" || tech.trim().length === 0)
    ) {
      throw new Error("최소 1개 이상의 유효한 기술 스택(techStack)이 필요합니다.");
    }
  }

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

  public get imageUrl(): string | undefined {
    return this.props.imageUrl;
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

  /**
   * Checks whether this project matches a search keyword across title, subtitle, tag, overview, or techStack.
   */
  public matchesQuery(query: string): boolean {
    const normalized = query.trim().toLowerCase();
    if (normalized.length === 0) return true;

    return (
      this.props.title.toLowerCase().includes(normalized) ||
      this.props.subtitle.toLowerCase().includes(normalized) ||
      this.props.tag.toLowerCase().includes(normalized) ||
      this.props.overview.toLowerCase().includes(normalized) ||
      this.props.techStack.some((tech) => tech.toLowerCase().includes(normalized))
    );
  }

  public containsTech(techName: string): boolean {
    const normalized = techName.trim().toLowerCase();
    if (!normalized) return false;
    return this.props.techStack.some((tech) => tech.toLowerCase().includes(normalized));
  }

  public isOngoing(): boolean {
    return /(진행\s*중|present|ongoing|현재)/i.test(this.props.period);
  }

  /**
   * Computes a numeric score from `period` for chronological sorting.
   * Ongoing projects rank highest, tie-broken by start year/month.
   */
  public getSortScore(): number {
    const tokens = this.props.period.match(/\d{4}(?:\.\d{1,2})?/g) ?? [];
    const toYearMonthNumber = (token: string | undefined): number => {
      if (!token) return 0;
      const [yearStr, monthStr] = token.split(".");
      const year = Number.parseInt(yearStr, 10) || 0;
      const month = Number.parseInt(monthStr ?? "1", 10) || 1;
      return year * 100 + month;
    };

    const startCode = toYearMonthNumber(tokens[0]);
    const endCode = this.isOngoing()
      ? 999999
      : toYearMonthNumber(tokens[1] ?? tokens[0]);

    return endCode * 1_000_000 + startCode;
  }

  public hasLiveDemo(): boolean {
    return Boolean(
      this.props.liveDemoUrl && this.props.liveDemoUrl !== this.props.githubUrl
    );
  }

  public getTroubleshootingCasesCount(): number {
    return this.props.featuresDetailed.filter(
      (feature) => feature.troubleshooting.length > 0
    ).length;
  }

  public getSummaryBadge(): string {
    return `[${this.props.tag}] ${this.props.title} (${this.props.period})`;
  }

  /**
   * Serializes the entity into a plain object DTO for React Server/Client boundary crossing.
   */
  public toDTO(): ProjectDataProps {
    return {
      ...this.props,
      contributions: [...this.props.contributions],
      techStack: [...this.props.techStack],
      techStackCategorized: this.props.techStackCategorized.map((category) => ({
        category: category.category,
        items: [...category.items],
      })),
      keyFeatures: [...this.props.keyFeatures],
      featuresDetailed: this.props.featuresDetailed.map((feature) => ({
        ...feature,
      })),
      metrics: this.props.metrics.map((metric) => ({ ...metric })),
      outcomes: [...this.props.outcomes],
    };
  }
}
