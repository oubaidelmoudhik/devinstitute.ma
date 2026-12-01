import Image from "next/image";
import Icon from "../common/Icon";

interface ProjectCardProps {
  title: string;
  technology: string;
  link?: string;
  imgLink?: string;
  priority?: boolean;
}
export default function ProjectCard({
  title,
  technology,
  link = "#",
  imgLink = "/assets/img/bg-img/20.webp",
  priority = false,
}: ProjectCardProps) {
  return (
    <>
      <div className="portfolio-card-two">
        <Image
          src={imgLink}
          alt={title}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
        />

        <div className="portfolio-overlay-content d-flex align-items-center justify-content-between">
          <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`View project ${title}`}>
            <Icon name="arrow_outward" size={20} />
          </a>
        </div>
      </div>

      <div className="portfolio-content-two">
        <h3>{title}</h3>
        <p className="mb-0">{technology}</p>
      </div>
    </>
  );
}
