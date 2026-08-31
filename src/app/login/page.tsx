import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="font-sans text-2xl font-semibold tracking-tight text-fg">
            OpsBoard
          </h1>
          <p className="mt-2 text-sm text-muted">
            Sign in to your operations dashboard
          </p>
        </div>

        <div className="rounded-card border border-border bg-bg p-6">
          <LoginForm />
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Demo: cenius@cenius.ai / cenius
        </p>
      </div>
    </div>
  );
}
