import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangContext";

type Preferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
};

const STORAGE_KEY = "revers-cookie-consent-v1";

export function CookieConsent() {
  const { lang } = useLang();
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const settingsDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setPreferences(JSON.parse(raw) as Preferences);
    } catch {
      setPreferences(null);
    }
  }, []);

  const save = (optional: boolean) => {
    const next: Preferences = {
      necessary: true,
      analytics: optional,
      marketing: optional,
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The current choice still applies in memory if browser storage is disabled.
    }
    setPreferences(next);
    settingsDialog.current?.close();
  };

  const copy =
    lang === "fr"
      ? {
          title: "Votre vie privée compte",
          body: "Le stockage nécessaire sert au fonctionnement du site et à mémoriser votre langue. Aucun outil analytique ou publicitaire facultatif n'est chargé avant votre choix.",
          reject: "Refuser les options",
          accept: "Accepter les options",
          settings: "Paramètres des témoins",
          withdraw: "Retirer mon consentement facultatif",
          close: "Fermer",
        }
      : lang === "es"
        ? {
            title: "Su privacidad importa",
            body: "El almacenamiento necesario permite el funcionamiento del sitio y recuerda su idioma. Ninguna herramienta opcional de análisis o publicidad se carga antes de su elección.",
            reject: "Rechazar opciones",
            accept: "Aceptar opciones",
            settings: "Configuración de cookies",
            withdraw: "Retirar mi consentimiento opcional",
            close: "Cerrar",
          }
        : {
            title: "Your privacy matters",
            body: "Necessary storage supports the site and remembers your language. No optional analytics or advertising tools load before you make a choice.",
            reject: "Reject optional",
            accept: "Accept optional",
            settings: "Cookie settings",
            withdraw: "Withdraw optional consent",
            close: "Close",
          };

  return (
    <>
      {!preferences && (
        <section
          aria-label={copy.title}
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-xl border border-ink/15 bg-white p-4 text-ink shadow-2xl sm:inset-x-auto sm:bottom-5 sm:left-5"
        >
          <h2 className="text-sm font-semibold">{copy.title}</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{copy.body}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => save(false)} className="rounded-md border border-ink/20 px-3 py-2 text-xs font-semibold">
              {copy.reject}
            </button>
            <button type="button" onClick={() => save(true)} className="rounded-md bg-ink px-3 py-2 text-xs font-semibold text-white">
              {copy.accept}
            </button>
          </div>
        </section>
      )}
      {preferences && (
        <>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => settingsDialog.current?.showModal()}
            className="fixed bottom-3 left-3 z-[60] rounded-full border border-ink/15 bg-white/95 px-3 py-2 text-[11px] font-medium text-ink shadow-md"
          >
            {copy.settings}
          </button>
          <dialog
            ref={settingsDialog}
            aria-labelledby="cookie-settings-title"
            className="fixed inset-x-3 bottom-3 top-auto mx-auto my-0 w-auto max-w-md rounded-xl bg-white p-5 text-ink shadow-2xl backdrop:bg-ink/50 sm:inset-y-0 sm:my-auto"
          >
            <h2 id="cookie-settings-title" className="text-lg font-semibold">{copy.settings}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{copy.body}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {lang === "fr" ? "Stockage nécessaire : toujours actif. Outils facultatifs : aucun n'est actuellement activé sur ce site." : lang === "es" ? "Almacenamiento necesario: siempre activo. Herramientas opcionales: ninguna está activada actualmente en este sitio." : "Necessary storage: always active. Optional tools: none are currently enabled on this site."}
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => save(false)} className="rounded-md border border-ink/20 px-3 py-2 text-xs font-semibold">
                {copy.withdraw}
              </button>
              <button type="button" onClick={() => settingsDialog.current?.close()} className="rounded-md bg-ink px-3 py-2 text-xs font-semibold text-white">
                {copy.close}
              </button>
            </div>
          </dialog>
        </>
      )}
    </>
  );
}
