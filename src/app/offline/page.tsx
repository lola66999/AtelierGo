import Link from "next/link";
import { WifiOff } from "lucide-react";

export const metadata = {
  title: "Offline — AtelierGo",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <WifiOff className="h-14 w-14 text-brand-400" />
      <h1 className="mt-4 font-heading text-3xl font-bold text-brand-900">
        Internet yo'q
      </h1>
      <p className="mt-3 text-ink/70">
        Internetga ulanishni tekshiring va qayta urinib ko'ring.
      </p>
      <p className="mt-1 text-sm text-ink/50">
        Нет подключения к интернету · No internet connection
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-brand-700 px-6 py-2.5 font-medium text-white hover:bg-brand-800"
      >
        AtelierGo
      </Link>
    </div>
  );
}