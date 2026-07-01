import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted-foreground">
          ExploreX AI — Discover smarter, travel better.
        </p>
        <Separator className="sm:hidden" />
        <p className="text-xs text-muted-foreground">
          shadcn/ui + Framer Motion configured
        </p>
      </div>
    </footer>
  );
}
