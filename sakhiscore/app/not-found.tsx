import { LinkButton, Brand } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="max-w-md w-full mx-auto px-page-margin md:px-gutter-xl pt-gutter-xl pb-gutter-sm flex items-center justify-center">
        <Brand />
      </header>
      <main className="flex-1 max-w-md w-full mx-auto px-page-margin md:px-gutter-xl py-gutter-lg flex flex-col items-center text-center gap-gutter-xl">
        <span className="w-20 h-20 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
            search_off
          </span>
        </span>
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Page not found</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            We couldn&apos;t find what you were looking for. Let&apos;s get you back on track.
          </p>
        </div>
        <LinkButton href="/home" icon="home">
          Go to your groups
        </LinkButton>
      </main>
    </div>
  );
}
