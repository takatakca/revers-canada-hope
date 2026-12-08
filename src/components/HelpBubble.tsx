import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { MessageCircle, X } from "lucide-react";
import { useLang } from "@/i18n/LangContext";

export function HelpBubble() {
  const { lang } = useLang();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [nearAction, setNearAction] = useState(false);

  useEffect(() => {
    const updatePosition = () => {
      const actions = document.querySelectorAll(
        'button[type="submit"], a[href^="tel:"], [data-primary-cta]',
      );
      const overlapsAction = Array.from(actions).some((element) => {
        const rect = element.getBoundingClientRect();
        return (
          rect.width > 0 &&
          rect.height > 0 &&
          rect.top < window.innerHeight &&
          rect.bottom > window.innerHeight - 112
        );
      });
      setNearAction(overlapsAction);
      if (overlapsAction) setOpen(false);
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);
    const observer = new MutationObserver(updatePosition);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
      observer.disconnect();
    };
  }, [pathname]);

  const label =
    lang === "fr" ? "Besoin d'aide ?" : lang === "es" ? "¿Necesita ayuda?" : "Need help?";

  if (nearAction) return null;

  return (
    <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] right-3 z-[55] sm:right-5">
      {open && (
        <div className="mb-3 w-64 rounded-xl border border-ink/10 bg-white p-4 text-ink shadow-2xl">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{label}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label={lang === "fr" ? "Fermer" : lang === "es" ? "Cerrar" : "Close"}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {lang === "fr"
              ? "Nous pouvons vous orienter vers la bonne ressource. N'envoyez pas de renseignements confidentiels sur les enfants."
              : lang === "es"
                ? "Podemos orientarle hacia el recurso adecuado. No envíe información confidencial sobre niños."
                : "We can point you to the right resource. Do not send confidential information about children."}
          </p>
          <Link to="/contact" className="mt-3 inline-flex w-full justify-center rounded-md bg-ink px-3 py-2 text-xs font-semibold text-white">
            {lang === "fr" ? "Nous contacter" : lang === "es" ? "Contáctenos" : "Contact us"}
          </Link>
          <a href="tel:5148252825" className="mt-2 inline-flex w-full justify-center text-xs font-semibold text-teal-deep underline">
            514-825-2825
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={label}
        className="flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-teal-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        <span>{label}</span>
      </button>
    </div>
  );
}
