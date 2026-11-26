import Link from "next/link";
import { WifiOff } from "lucide-react";

export const metadata = {
  title: "Offline",
};

export default function OfflinePage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-200 text-slate-700">
        <WifiOff className="h-7 w-7" />
      </div>
      <h1 className="mt-5 text-2xl font-bold text-slate-900">
        You are currently offline
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Check your internet connection and try again. Previously viewed pages
        may still be available.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Back to Home
      </Link>
    </div>
  );
}
