import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LangContext";

const DISMISSED_KEY = "revers-welcome-popup-dismissed-v1";
const REGISTERED_KEY = "revers-client-registered-v1";

export function WelcomeSignupPopup() {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let active = true;
    const check = async () => {
      try {
        if (
          window.localStorage.getItem(REGISTERED_KEY) === "true" ||
          window.localStorage.getItem(DISMISSED_KEY) === "true"
        ) {
          return;
        }
        const response = await fetch("/api/auth/takatak/session", {
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!response.ok) return;
        const session = (await response.json()) as { authenticated?: boolean };
        if (!active) return;
        if (session.authenticated) {
          window.localStorage.setItem(REGISTERED_KEY, "true");
          return;
        }
        setVisible(true);
      } catch {
        // Fail closed: no popup when registration status cannot be checked.
      }
    };
    void check();
    return () => {
      active = false;
    };
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // The popup still closes for this page session.
    }
    setVisible(false);
  };

  if (!visible) return null;

  const copy =
    lang === "fr"
      ? {
          title: "Bienvenue chez REVERS CANADA",
          body: "Créez votre accès pour découvrir nos ressources et recevoir les informations sur l'offre de bienvenue. Le montant du rabais n'est pas encore publié; aucune valeur n'est annoncée ici.",
          signup: "M'inscrire",
          existing: "J'ai déjà un compte",
          close: "Fermer",
        }
      : lang === "es"
        ? {
            title: "Bienvenido a REVERS CANADA",
            body: "Cree su acceso para descubrir nuestros recursos y recibir información sobre la oferta de bienvenida. El importe del descuento aún no está publicado; aquí no se anuncia ninguna cantidad.",
            signup: "Registrarme",
            existing: "Ya tengo una cuenta",
            close: "Cerrar",
          }
        : {
            title: "Welcome to REVERS CANADA",
            body: "Create your access to explore our resources and receive information about the welcome offer. The discount amount has not been published; no amount is promised here.",
            signup: "Sign up",
            existing: "I already have an account",
            close: "Close",
          };

  return (
    <div className="fixed inset-0 z-[65] flex items-center justify-center bg-ink/55 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-signup-title"
        className="relative w-full max-w-md rounded-2xl bg-white p-6 text-ink shadow-2xl sm:p-8"
      >
        <button type="button" onClick={dismiss} className="absolute right-4 top-4 text-xs text-muted-foreground underline">
          {copy.close}
        </button>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">REVERS CANADA</p>
        <h2 id="welcome-signup-title" className="mt-3 font-display text-3xl">{copy.title}</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy.body}</p>
        <a
          href="/api/auth/takatak/start"
          onClick={dismiss}
          className="mt-6 flex min-h-12 items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white"
        >
          {copy.signup}
        </a>
        <button type="button" onClick={dismiss} className="mt-3 w-full py-2 text-xs font-semibold text-teal-deep underline">
          {copy.existing}
        </button>
      </section>
    </div>
  );
}
