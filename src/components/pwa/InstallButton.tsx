"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function InstallButton() {
  const { t } = useLang();
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const nav = navigator as Navigator & { standalone?: boolean };
    if (
      window.matchMedia("(display-mode: standalone)").matches ||
      nav.standalone
    ) {
      setInstalled(true);
      return;
    }
    setIsIos(/iphone|ipad|ipod/i.test(navigator.userAgent));

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as InstallEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // O'rnatilgan bo'lsa yoki brauzer o'rnatishni qo'llamasa, tugma ko'rinmaydi
  if (installed || (!deferred && !isIos)) return null;

  const onClick = async () => {
    if (deferred) {
      await deferred.prompt();
      await deferred.userChoice;
      setDeferred(null);
    } else {
      setHelp((v) => !v);
    }
  };

  return (
    <div>
      <button
        onClick={onClick}
        className="flex items-center gap-2 rounded-full border border-brand-300 px-4 py-2 text-sm font-medium text-brand-100 transition hover:bg-brand-800"
      >
        <Download className="h-4 w-4" />
        {t("pwa.install")}
      </button>
      {help && (
        <p className="mt-2 max-w-xs text-xs text-brand-200">
          {t("pwa.iosHelp")}
        </p>
      )}
    </div>
  );
}