"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Eye, EyeOff, Loader2 } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirm?: string;
  form?: string;
};

const textLink =
  "rounded-sm text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const errorText = "text-[0.85rem] text-destructive";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  function validate(): FieldErrors {
    const next: FieldErrors = {};

    if (!name.trim()) next.name = "Enter your full name.";

    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      next.email = "Enter a valid email, like name@company.com.";

    if (phone.trim() && !/^\+?[\d\s().-]{7,}$/.test(phone.trim()))
      next.phone = "Enter a valid phone number or leave it blank.";

    if (!password) next.password = "Create a password.";
    else if (password.length < 8)
      next.password = "Use at least 8 characters.";

    if (!confirm) next.confirm = "Confirm your password.";
    else if (confirm !== password) next.confirm = "Passwords don't match.";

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
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          password,
        }),
      });

      if (res.status === 201) {
        // Keep loading=true so the button stays disabled during navigation
        router.replace("/sign-in");
        return;
      }

      if (res.status === 409) {
        setErrors({ email: "An account with this email already exists." });
      } else if (res.status === 400) {
        setErrors({
          form: "Check your details. Use a valid email and a password of 8+ characters.",
        });
      } else if (res.status === 429) {
        setErrors({
          form: "Too many attempts. Please wait a bit and try again.",
        });
      } else {
        setErrors({
          form: "Something went wrong on our end. Please try again.",
        });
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
          Know what you have, before you run out.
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
              Create account
            </h1>
            <p className="leading-normal text-muted-foreground">
              Set up your StockWise account in a minute.
            </p>
          </div>

          {errors.form && (
            <Alert variant="destructive" role="alert">
              <AlertDescription>{errors.form}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="h-11"
            />
            {errors.name && (
              <p id="name-error" className={errorText}>
                {errors.name}
              </p>
            )}
          </div>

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
              <p id="email-error" className={errorText}>
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <Label htmlFor="phone">Phone</Label>
              <span className="text-[0.85rem] text-muted-foreground">
                Optional
              </span>
            </div>
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 555 123 4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className="h-11"
            />
            {errors.phone && (
              <p id="phone-error" className={errorText}>
                {errors.phone}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? "password-error" : "password-hint"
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
            {errors.password ? (
              <p id="password-error" className={errorText}>
                {errors.password}
              </p>
            ) : (
              <p
                id="password-hint"
                className="text-[0.85rem] text-muted-foreground">
                At least 8 characters.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirm">Confirm password</Label>
            <Input
              id="confirm"
              name="confirm"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={!!errors.confirm}
              aria-describedby={errors.confirm ? "confirm-error" : undefined}
              className="h-11"
            />
            {errors.confirm && (
              <p id="confirm-error" className={errorText}>
                {errors.confirm}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-[2.875rem] font-semibold">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" />
                Creating account…
              </>
            ) : (
              "Create account"
            )}
          </Button>

          <p className="mt-1 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/sign-in" className={textLink}>
              Sign in
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}