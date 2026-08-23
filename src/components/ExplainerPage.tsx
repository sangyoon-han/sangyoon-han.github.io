import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import type { ExplainerPage as ExplainerPageContent, ExplainerVisual } from "../content/explainers";

type ExplainerPageProps = {
  title: string;
  meta: string;
  secondaryMeta?: string;
  content: ExplainerPageContent;
  sourceUrl?: string;
  sourceLabel?: string;
  methodLabel: string;
  resultLabel: string;
};

function VisualNode({ node, index }: { node: ExplainerVisual["nodes"][number]; index: number }) {
  return (
    <li className="explainer-visual__node">
      <span>{String(index + 1).padStart(2, "0")}</span>
      <strong>{node.title}</strong>
      <small>{node.detail}</small>
      {node.value && <em>{node.value}</em>}
    </li>
  );
}

function ExplainerVisualGraphic({ visual }: { visual: ExplainerVisual }) {
  if (visual.kind === "map") {
    return (
      <div className="explainer-map" role="img" aria-label={visual.label}>
        <span className="explainer-map__axis explainer-map__axis--x">{visual.axes?.[0]}</span>
        <span className="explainer-map__axis explainer-map__axis--y">{visual.axes?.[1]}</span>
        <i className="explainer-map__point" aria-hidden="true" />
        <ol className="explainer-map__legend">
          {visual.nodes.map((node, index) => <VisualNode node={node} index={index} key={node.title} />)}
        </ol>
      </div>
    );
  }

  if (visual.kind === "spectrum") {
    return (
      <div className="explainer-spectrum" role="img" aria-label={visual.label}>
        <div className="explainer-spectrum__bars" aria-hidden="true">
          {[34, 58, 86, 48, 72, 42, 64, 28, 52, 22, 38, 18].map((height, index) => (
            <i key={`${height}-${index}`} style={{ "--bar-height": `${height}%` } as CSSProperties} />
          ))}
        </div>
        <ol className="explainer-spectrum__legend">
          {visual.nodes.map((node, index) => <VisualNode node={node} index={index} key={node.title} />)}
        </ol>
      </div>
    );
  }

  return (
    <ol
      className={`explainer-visual__nodes explainer-visual__nodes--${visual.kind}`}
      role="img"
      aria-label={visual.label}
    >
      {visual.nodes.map((node, index) => (
        <VisualNode node={node} index={index} key={`${node.title}-${index}`} />
      ))}
    </ol>
  );
}

export function ExplainerPage({
  title,
  meta,
  secondaryMeta,
  content,
  sourceUrl,
  sourceLabel = "Open source",
  methodLabel,
  resultLabel,
}: ExplainerPageProps) {
  return (
    <article className="explainer-page">
      <header className="explainer-page__header">
        <div className="explainer-page__topline">
          <p className="eyebrow">{content.kicker}</p>
          {sourceUrl && (
            <a href={sourceUrl} target="_blank" rel="noreferrer">
              {sourceLabel}
              <ArrowUpRight aria-hidden="true" weight="bold" />
            </a>
          )}
        </div>
        <h2 tabIndex={-1}>{content.plainTitle}</h2>
        <p className="explainer-page__canonical-title">{title}</p>
        <p className="explainer-page__meta">{meta}{secondaryMeta ? ` · ${secondaryMeta}` : ""}</p>
        <p className="explainer-page__summary">{content.summary}</p>
      </header>

      <figure className={`explainer-visual explainer-visual--${content.visual.kind}`}>
        <figcaption>{content.visual.label}</figcaption>
        <ExplainerVisualGraphic visual={content.visual} />
      </figure>

      <section className="explainer-question">
        <span>Why</span>
        <div>
          <h3>{content.question}</h3>
          <p>{content.answer}</p>
        </div>
      </section>

      <div className="explainer-page__lower">
        <section className="explainer-method">
          <span>{methodLabel}</span>
          <ol>
            {content.method.map((step) => (
              <li key={step}>
                <ArrowRight aria-hidden="true" weight="bold" />
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="explainer-result">
          <span>{resultLabel}</span>
          <p>{content.outcome}</p>
        </section>
      </div>

      {content.sourceNote && <p className="explainer-page__source-note">{content.sourceNote}</p>}
    </article>
  );
}
