"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/Button";

interface Props {
  name: string;
  email: string;
  userId: string;
}

export function ProfileForm({ name, email, userId }: Props) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          currentPassword,
          newPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message ?? "Failed to update password.");
        return;
      }

      setSuccess("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Profile section */}
      <div className="rounded-card border border-border bg-surface px-5 py-4">
        <h2 className="text-sm font-semibold text-fg">Profile</h2>
        <div className="mt-4 space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Name
            </label>
            <input
              type="text"
              readOnly
              value={name}
              className="w-full rounded-btn border border-border bg-bg px-3 py-2 text-sm text-fg cursor-default"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted">
              Email
            </label>
            <input
              type="email"
              readOnly
              value={email}
              className="w-full rounded-btn border border-border bg-bg px-3 py-2 text-sm text-fg cursor-default"
            />
          </div>
        </div>
      </div>

      {/* Password section */}
      <div className="rounded-card border border-border bg-surface px-5 py-4">
        <h2 className="text-sm font-semibold text-fg">Change Password</h2>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {error && (
            <div
              role="alert"
              className="rounded-btn border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger"
            >
              {error}
            </div>
          )}
          {success && (
            <div
              role="status"
              className="rounded-btn border border-ok/30 bg-ok/10 px-3 py-2 text-sm text-ok"
            >
              {success}
            </div>
          )}

          <div>
            <label
              htmlFor="current-password"
              className="mb-1 block text-xs font-medium text-muted"
            >
              Current Password
            </label>
            <input
              id="current-password"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={cn(
                "w-full rounded-btn border border-border bg-bg px-3 py-2 text-sm text-fg",
                "focus:outline-none focus:ring-2 focus:ring-ring",
              )}
            />
          </div>

          <div>
            <label
              htmlFor="new-password"
              className="mb-1 block text-xs font-medium text-muted"
            >
              New Password
            </label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={cn(
                "w-full rounded-btn border border-border bg-bg px-3 py-2 text-sm text-fg",
                "focus:outline-none focus:ring-2 focus:ring-ring",
              )}
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="mb-1 block text-xs font-medium text-muted"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={cn(
                "w-full rounded-btn border border-border bg-bg px-3 py-2 text-sm text-fg",
                "focus:outline-none focus:ring-2 focus:ring-ring",
              )}
            />
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Updating…" : "Update Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
