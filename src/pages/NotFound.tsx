import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="font-display text-7xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-white">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-slate-400">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Button className="mt-6" onClick={() => (window.location.href = "/")}>
        Back to Home
      </Button>
    </div>
  );
}
