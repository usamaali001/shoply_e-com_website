"use client";

import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AuthPage() {
  return (
    <section className="mx-auto grid max-w-md px-6 py-20">
      <div className="rounded-xl border bg-surface p-6 shadow-soft">
        <h1 className="text-3xl font-semibold tracking-tight">
          Login / Signup
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Supabase-ready UI. Auth is mocked for now.
        </p>

        <div className="mt-6 space-y-4">
          <Input placeholder="Email address" type="email" />
          <Input placeholder="Password" type="password" />

          <Button
            className="w-full"
            onClick={() => toast.success("Mock login successful")}
          >
            Continue
          </Button>
        </div>
      </div>
    </section>
  );
}
