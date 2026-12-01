import { Metadata } from "next";
import { PortfolioService } from "@/core/services/PortfolioService";
import ProjectDetailView from "@/components/project/ProjectDetailView";

type Props = {
  params: Promise<{ id: string }>;
};

const portfolioService = PortfolioService.getInstance();

export async function generateStaticParams() {
  const ids = portfolioService.getAllProjectIds();
  return ids.map((id) => ({
    id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = portfolioService.getProject(id);
  return {
    title: `${project.title} | Belance Jason Portfolio`,
    description: project.oneLineSummary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = portfolioService.getProject(id);

  return <ProjectDetailView project={project.toDTO()} />;
}
