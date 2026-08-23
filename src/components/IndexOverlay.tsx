import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowRight, X } from "@phosphor-icons/react";
import { getIndexItems, type PortfolioView } from "../content/conversation";
import { localeCopy, type Locale } from "../content/locale";

type IndexOverlayProps = {
  onClose: () => void;
  onNavigate: (target: PortfolioView) => void;
  locale: Locale;
};

export function IndexOverlay({ onClose, onNavigate, locale }: IndexOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const copy = localeCopy[locale].index;
  const indexItems = getIndexItems(locale);

  useEffect(() => { closeRef.current?.focus(); }, []);

  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="index-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div
        className="index-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="index-title"
        ref={panelRef}
        onKeyDown={trapFocus}
      >
        <header>
          <div><p className="eyebrow">{copy.eyebrow}</p><h2 id="index-title">{copy.title}</h2></div>
          <button type="button" onClick={onClose} ref={closeRef} aria-label={copy.close}>
            <X aria-hidden="true" weight="bold" />
          </button>
        </header>
        <nav aria-label={copy.navigation}>
          {indexItems.map((item) => (
            <button type="button" key={item.title} onClick={() => onNavigate(item.target)}>
              <span><strong>{item.title}</strong><small>{item.description}</small></span>
              <ArrowRight aria-hidden="true" weight="bold" />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
