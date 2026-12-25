"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Eye, EyeOff, Loader2 } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FieldErrors = { email?: string; password?: string; form?: string };

const textLink =
  "rounded-sm text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email))
      next.email = "Enter a valid email, like name@company.com.";
    if (!password) next.password = "Enter your password.";
    return next;
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email: email.trim(), password, remember }),
      });

      if (res.ok) {
        // Keep loading=true so the button stays disabled during navigation
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      if (res.status === 429) {
        setErrors({
          form: "Too many attempts. Please wait a bit and try again.",
        });
      } else if (res.status === 400 || res.status === 401) {
        setErrors({
          form: "That email and password don't match. Check them and try again.",
        });
      } else {
        setErrors({ form: "Something went wrong on our end. Please try again." });
      }
    } catch {
      setErrors({ form: "Couldn't reach the server. Check your connection." });
    }

    setLoading(false);
  }

  return (
    <main className="grid min-h-screen grid-cols-1 grid-rows-[auto_1fr] bg-background text-foreground min-[801px]:grid-cols-[5fr_6fr] min-[801px]:grid-rows-1">
      {/* Brand panel */}
      <section
        aria-hidden="true"
        className="relative flex min-h-36 flex-col justify-end gap-3 overflow-hidden bg-primary p-6 text-primary-foreground min-[801px]:p-12">
        <div className="absolute -left-[20%] -top-[30%] aspect-square w-[140%] rounded-full [-webkit-mask-image:radial-gradient(circle_at_50%_50%,#000_0%,transparent_68%)] [mask-image:radial-gradient(circle_at_50%_50%,#000_0%,transparent_68%)] bg-[repeating-radial-gradient(circle_at_50%_50%,transparent_0_34px,rgba(255,255,255,0.18)_34px_35px)]" />
        <p className="relative text-xl font-bold tracking-tight">StockWise</p>
        <p className="relative max-w-[22ch] text-2xl font-semibold leading-[1.05] tracking-[-0.025em] min-[801px]:max-w-[14ch] min-[801px]:text-[clamp(2rem,3.6vw,3.25rem)]">
          Pick up where your team left off.
        </p>
      </section>

      {/* Form panel */}
      <section className="flex items-start justify-center px-6 py-8 min-[801px]:items-center">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full max-w-sm flex-col gap-[1.125rem]">
          <div className="space-y-2">
            <h1 className="text-[2rem] font-semibold tracking-[-0.02em]">
              Sign in
            </h1>
            <p className="leading-normal text-muted-foreground">
              Welcome back. Use your work email to continue.
            </p>
          </div>

          {errors.form && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{errors.form}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="h-11"
            />
            {errors.email && (
              <p id="email-error" className="text-[0.85rem] text-destructive">
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className={textLink}>
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
                className="h-11 pr-11"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-1 top-1/2 size-9 -translate-y-1/2 text-muted-foreground">
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
            {errors.password && (
              <p
                id="password-error"
                className="text-[0.85rem] text-destructive">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <Checkbox
              id="remember"
              checked={remember}
              onCheckedChange={(v) => setRemember(v === true)}
            />
            <Label htmlFor="remember" className="cursor-pointer font-normal">
              Keep me signed in on this device
            </Label>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-[2.875rem] font-semibold">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" />
                Signing in…
              </>
            ) : (
              "Sign in"
            )}
          </Button>

          {/* Paste your commented-out "Continue with Google" block back here. */}

          <p className="mt-1 text-center text-sm text-muted-foreground">
            New to StockWise?{" "}
            <Link href="/sign-up" className={textLink}>
              Create an account
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}