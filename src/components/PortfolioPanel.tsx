import {
  ArrowRight,
  ArrowUpRight,
  CaretDown,
  EnvelopeSimple,
  LinkedinLogo,
} from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { ExplainerPage } from "./ExplainerPage";
import type { PortfolioView } from "../content/conversation";
import { getProjectExplainer, getPublicationExplainer } from "../content/explainers";
import { localeCopy, type Locale } from "../content/locale";
import {
  certifications,
  education,
  experience,
  honors,
  patents,
  profile,
  projectSceneTitles,
  projects,
  publicationSceneTitles,
  publications,
  skillGroups,
} from "../content/portfolio";
import {
  certificationsKo,
  educationKo,
  experienceKo,
  honorsKo,
  patentsKo,
  profileKo,
  projectsKo,
  publicationsKo,
  skillGroupsKo,
} from "../content/portfolio-ko";

type PortfolioPanelProps = {
  view: PortfolioView;
  onNavigate: (target: PortfolioView) => void;
  locale: Locale;
};

const portfolioContent = {
  en: { certifications, education, experience, honors, patents, profile, projects, publications, skillGroups },
  ko: {
    certifications: certificationsKo,
    education: educationKo,
    experience: experienceKo,
    honors: honorsKo,
    patents: patentsKo,
    profile: profileKo,
    projects: projectsKo,
    publications: publicationsKo,
    skillGroups: skillGroupsKo,
  },
} as const;

type LocalizedPortfolio =
  | typeof portfolioContent.en
  | typeof portfolioContent.ko;

type PanelCopy = (typeof localeCopy)[Locale]["panels"];

function TimelineEntry({
  period,
  highlighted = false,
  children,
}: {
  period: string;
  highlighted?: boolean;
  children: ReactNode;
}) {
  return (
    <li className={highlighted ? "timeline__item is-highlighted" : "timeline__item"}>
      <time className="timeline__period">{period}</time>
      <span className="timeline__marker" aria-hidden="true" />
      <div className="timeline__content">{children}</div>
    </li>
  );
}

function PanelHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="panel-header">
      <h2 tabIndex={-1}>{title}</h2>
      <p>{description}</p>
    </header>
  );
}

function ProjectsPanel({
  onNavigate,
  content,
  copy,
}: Pick<PortfolioPanelProps, "onNavigate"> & {
  content: LocalizedPortfolio;
  copy: PanelCopy;
}) {
  return (
    <>
      <PanelHeader
        title={copy.projects.title}
        description={copy.projects.description}
      />
      <ol className="timeline timeline--projects" aria-label={copy.projects.timeline}>
        {content.projects.map((project, index) => (
          <TimelineEntry
            period={project.period}
            highlighted={index === 0}
            key={project.title}
          >
            <button
              className="timeline-project"
              type="button"
              aria-label={project.title}
              title={project.title}
              onClick={() => onNavigate({ id: "project", item: index })}
            >
              <span>
                <strong>{projectSceneTitles[index] ?? project.title}</strong>
                <small>{project.tools}</small>
              </span>
              <ArrowRight aria-hidden="true" weight="bold" />
            </button>
          </TimelineEntry>
        ))}
      </ol>
    </>
  );
}

function ProjectDetail({
  view,
  content,
  copy,
  locale,
}: {
  view: PortfolioView;
  content: LocalizedPortfolio;
  copy: PanelCopy;
  locale: Locale;
}) {
  const project = content.projects[view.item ?? 0] ?? content.projects[0];
  const explainer = getProjectExplainer(view.item ?? 0, locale);
  return (
    <ExplainerPage
      title={project.title}
      meta={project.period}
      secondaryMeta={project.tools}
      content={explainer}
      methodLabel={copy.project.method}
      resultLabel={copy.project.result}
    />
  );
}

function ResearchPanel({
  onNavigate,
  content,
  copy,
}: Pick<PortfolioPanelProps, "onNavigate"> & {
  content: LocalizedPortfolio;
  copy: PanelCopy;
}) {
  const categories = [
    {
      title: copy.research.publications,
      description: copy.publications.description,
      count: content.publications.length,
      target: { id: "publications" } as PortfolioView,
    },
    {
      title: copy.research.patents,
      description: copy.patents.description,
      count: content.patents.length,
      target: { id: "patents" } as PortfolioView,
    },
    {
      title: copy.research.honors,
      description: copy.honors.description,
      count: content.honors.length,
      target: { id: "honors" } as PortfolioView,
    },
  ];

  return (
    <>
      <PanelHeader
        title={copy.research.title}
        description={copy.research.description}
      />
      <nav className="research-categories" aria-label={copy.research.navigation}>
        {categories.map((category) => (
          <button
            type="button"
            className="research-category"
            key={category.title}
            aria-label={`${category.title}, ${category.count}`}
            onClick={() => onNavigate(category.target)}
          >
            <span className="research-category__count">{category.count}</span>
            <span className="research-category__copy">
              <strong>{category.title}</strong>
              <small>{category.description}</small>
            </span>
            <ArrowRight aria-hidden="true" weight="bold" />
          </button>
        ))}
      </nav>
    </>
  );
}

function PublicationsPanel({
  content,
  copy,
  onNavigate,
}: {
  content: LocalizedPortfolio;
  copy: PanelCopy;
  onNavigate: (target: PortfolioView) => void;
}) {
  const publicationGroups = [...new Set(content.publications.map((item) => item.year))].map((year) => ({
    year,
    items: content.publications.filter((item) => item.year === year),
  }));

  return (
    <>
      <PanelHeader
        title={copy.publications.title}
        description={copy.publications.description}
      />
      <ol className="timeline timeline--publications" aria-label={copy.publications.timeline}>
        {publicationGroups.map((group, index) => (
          <TimelineEntry period={group.year} highlighted={index === 0} key={group.year}>
            <section className="publication-year">
              {group.items.map((publication) => {
                const publicationIndex = content.publications.findIndex(
                  (item) => item.title === publication.title,
                );
                return (
                <article key={publication.title}>
                  <h4>
                    <button
                      type="button"
                      className="research-record-link"
                      aria-label={publication.title}
                      title={publication.title}
                      onClick={() => onNavigate({
                        id: "publication",
                        item: publicationIndex,
                      })}
                    >
                      <span>{publicationSceneTitles[publicationIndex] ?? publication.title}</span>
                      <ArrowRight aria-hidden="true" weight="bold" />
                    </button>
                  </h4>
                  <p>{publication.venue}</p>
                </article>
                );
              })}
            </section>
          </TimelineEntry>
        ))}
      </ol>
    </>
  );
}

function PublicationDetail({
  view,
  content,
  copy,
  locale,
}: {
  view: PortfolioView;
  content: LocalizedPortfolio;
  copy: PanelCopy;
  locale: Locale;
}) {
  const publication = content.publications[view.item ?? 0] ?? content.publications[0];
  const explainer = getPublicationExplainer(view.item ?? 0, locale);
  return (
    <ExplainerPage
      title={publication.title}
      meta={`${publication.venue} · ${publication.year}`}
      content={explainer}
      sourceUrl={publication.url}
      sourceLabel={copy.publications.openPaper}
      methodLabel={copy.publications.method}
      resultLabel={copy.publications.result}
    />
  );
}

function PatentsPanel({ content, copy }: { content: LocalizedPortfolio; copy: PanelCopy }) {
  return (
    <>
      <PanelHeader
        title={copy.patents.title}
        description={copy.patents.description}
      />
      <div className="patent-index">
        {content.patents.map((patent) => (
          <article key={patent.registration}>
            <h3>
              {patent.url ? (
                <a
                  className="research-record-link"
                  href={patent.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{patent.title}</span>
                  <ArrowUpRight aria-hidden="true" weight="bold" />
                </a>
              ) : (
                patent.title
              )}
            </h3>
            <p>{patent.registration}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function HonorsPanel({ content, copy }: { content: LocalizedPortfolio; copy: PanelCopy }) {
  const honorGroups = [...new Set(content.honors.map((item) => item.year))].map((year) => ({
    year,
    items: content.honors.filter((item) => item.year === year),
  }));

  return (
    <>
      <PanelHeader
        title={copy.honors.title}
        description={copy.honors.description}
      />
      <ol className="timeline timeline--honors" aria-label={copy.honors.timeline}>
        {honorGroups.map((group, index) => (
          <TimelineEntry period={group.year} highlighted={index === 0} key={group.year}>
            <div className="honor-year">
              {group.items.map((honor) => (
                <article key={honor.name}>
                  <h3>{honor.name}</h3>
                  <p>{honor.organization}</p>
                </article>
              ))}
            </div>
          </TimelineEntry>
        ))}
      </ol>
    </>
  );
}

function ExperiencePanel({ content, copy }: { content: LocalizedPortfolio; copy: PanelCopy }) {
  return (
    <>
      <PanelHeader
        title={copy.experience.title}
        description={copy.experience.description}
      />
      <ol className="timeline timeline--experience" aria-label={copy.experience.timeline}>
        {content.experience.map((item, index) => (
          <TimelineEntry
            period={item.period}
            highlighted={index === 0}
            key={`${item.organization}-${item.role}`}
          >
            <article className="experience-entry">
              <h3>{item.organization}</h3>
              <strong>{item.role}</strong>
              <p>{item.summary}</p>
              <small>{item.topics}</small>
            </article>
          </TimelineEntry>
        ))}
      </ol>
    </>
  );
}

function AboutPanel({ content, copy }: { content: LocalizedPortfolio; copy: PanelCopy }) {
  return (
    <>
      <PanelHeader
        title={copy.about.title}
        description={copy.about.description}
      />
      <div className="about-layout">
        <section className="about-intro">
          <p>{content.profile.introduction}</p>
          <dl className="about-facts">
            <div><dt>{copy.about.current}</dt><dd>{content.profile.role}<br />{content.profile.company}</dd></div>
            <div><dt>{copy.about.basedIn}</dt><dd>{content.profile.location}</dd></div>
          </dl>
        </section>
        <section className="about-block">
          <h3>{copy.about.education}</h3>
          <ol className="timeline timeline--education" aria-label={copy.about.educationTimeline}>
            {content.education.map((item) => (
              <TimelineEntry period={item.period} key={item.degree}>
                <article className="education-entry">
                <h4>{item.degree}</h4>
                <span>{item.school}{item.detail ? ` - ${item.detail}` : ""}</span>
                {item.grade && <small>{item.grade}</small>}
                </article>
              </TimelineEntry>
            ))}
          </ol>
        </section>
        <section className="about-block">
          <h3>{copy.about.certifications}</h3>
          {content.certifications.map((item) => (
            <article className="certification-entry" key={item.name}>
              <h4>{item.name}</h4>
              <span>{item.issuer}</span>
            </article>
          ))}
        </section>
        <section className="skills-block">
          <h3>{copy.about.skills}</h3>
          <div className="skill-groups">
            {content.skillGroups.map((group) => (
              <details className="skill-group" key={group.category}>
                <summary>
                  <span>{group.category}</span>
                  <small>{group.skills.length}</small>
                  <CaretDown aria-hidden="true" weight="bold" />
                </summary>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function ContactPanel({ content, copy }: { content: LocalizedPortfolio; copy: PanelCopy }) {
  return (
    <>
      <PanelHeader
        title={copy.contact.title}
        description={copy.contact.description}
      />
      <div className="contact-options">
        <a href={`mailto:${content.profile.email}`}>
          <EnvelopeSimple aria-hidden="true" />
          <span><strong>{copy.contact.email}</strong><small>{content.profile.email}</small></span>
          <ArrowUpRight aria-hidden="true" weight="bold" />
        </a>
        <a href={content.profile.linkedin} target="_blank" rel="noreferrer">
          <LinkedinLogo aria-hidden="true" />
          <span><strong>{copy.contact.linkedin}</strong><small>{copy.contact.profile}</small></span>
          <ArrowUpRight aria-hidden="true" weight="bold" />
        </a>
      </div>
    </>
  );
}

export function PortfolioPanel({ view, onNavigate, locale }: PortfolioPanelProps) {
  const content = portfolioContent[locale];
  const copy = localeCopy[locale].panels;

  return (
    <div className="content-panel__scroll">
      {view.id === "projects" && <ProjectsPanel onNavigate={onNavigate} content={content} copy={copy} />}
      {view.id === "project" && <ProjectDetail view={view} content={content} copy={copy} locale={locale} />}
      {view.id === "research" && <ResearchPanel onNavigate={onNavigate} content={content} copy={copy} />}
      {view.id === "publications" && <PublicationsPanel content={content} copy={copy} onNavigate={onNavigate} />}
      {view.id === "publication" && <PublicationDetail view={view} content={content} copy={copy} locale={locale} />}
      {view.id === "patents" && <PatentsPanel content={content} copy={copy} />}
      {view.id === "honors" && <HonorsPanel content={content} copy={copy} />}
      {view.id === "experience" && <ExperiencePanel content={content} copy={copy} />}
      {view.id === "about" && <AboutPanel content={content} copy={copy} />}
      {view.id === "contact" && <ContactPanel content={content} copy={copy} />}
    </div>
  );
}
