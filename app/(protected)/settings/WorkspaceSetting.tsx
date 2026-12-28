"use client";

import {
  useEffect,
  useState,
  type ComponentProps,
  type SubmitEvent,
} from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Pencil } from "lucide-react";

const workspaceItemList = [
  {
    name: "Name",
    value: "name",
    type: "text",
    autoComplete: "organization",
    formDescription: "Enter new company name.",
  },
  {
    name: "Email",
    value: "email",
    type: "email",
    autoComplete: "email",
    formDescription: "Enter new email address.",
  },
  {
    name: "Phone",
    value: "phone",
    type: "tel",
    autoComplete: "tel",
    formDescription: "Enter new phone number.",
  },
  {
    name: "Password",
    value: "password",
    type: "password",
    autoComplete: "new-password",
    formDescription: "Enter new password.",
  },
];

type WorkspaceItem = (typeof workspaceItemList)[number];

const MIN_PASSWORD_LENGTH = 8;

const USER_URL = "/api/me";

type User = {
  name: string | null;
  email: string;
  phone: string | null;
  passwordUpdatedAt?: string | null;
};

const USER_COOKIE = "workspace_user";
const COOKIE_MAX_AGE = 60 * 5; // seconds

function readUserCookie(): User | null {
  const entry = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${USER_COOKIE}=`));
  if (!entry) return null;

  try {
    return JSON.parse(decodeURIComponent(entry.slice(USER_COOKIE.length + 1)));
  } catch {
    return null;
  }
}

function writeUserCookie({ name, email, phone, passwordUpdatedAt }: User) {
  const value = encodeURIComponent(
    JSON.stringify({ name, email, phone, passwordUpdatedAt }),
  );
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${USER_COOKIE}=${value}; Max-Age=${COOKIE_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

export function clearUserCookie() {
  document.cookie = `${USER_COOKIE}=; Max-Age=0; Path=/`;
}

async function fetchUser(): Promise<User> {
  const res = await fetch(USER_URL, { credentials: "same-origin" });
  if (!res.ok) throw new Error("Couldn’t load your details.");
  return res.json();
}

async function updatePassword(currentPassword: string, password: string) {
  const res = await fetch(USER_URL, {
    method: "PATCH",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentPassword, password }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(
      body?.message ?? "Couldn’t update the password. Try again.",
    );
  }

  return (await res.json()) as User;
}

async function updateProfile(field: string, value: string) {
  const res = await fetch(USER_URL, {
    method: "PATCH",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [field]: value.trim() }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? `Couldn’t update the ${field}.`);
  }

  return (await res.json()) as User;
}

const NO_RING =
  "ring-0 ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 aria-invalid:ring-0";

const PasswordInput = (props: ComponentProps<typeof Input>) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className={`pr-10 ${NO_RING}`}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}>
        {visible ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
};

// Rendered inside DialogContent, so its state resets each time the dialog closes.
const EditForm = ({
  item,
  onSave,
}: {
  item: WorkspaceItem;
  onSave: (value: string, currentPassword: string) => Promise<void>;
}) => {
  const [value, setValue] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const isPassword = item.value === "password";
  const tooShort = isPassword && value.length < MIN_PASSWORD_LENGTH;
  const mismatch = isPassword && value !== confirm;
  const showTooShort = tooShort && submitted;
  const showMismatch =
    mismatch && (submitted || confirm.length >= value.length) && confirm !== "";
  const confirmMissing = isPassword && submitted && confirm === "";

  const ValueInput = isPassword ? PasswordInput : Input;

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (tooShort || mismatch || saving) return;

    setError("");
    setSaving(true);
    try {
      await onSave(value, currentPassword);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>Change {item.name.toLowerCase()}</DialogTitle>
      </DialogHeader>

      {isPassword && (
        <Field>
          <Label htmlFor="currentPassword">Current password</Label>
          <PasswordInput
            id="currentPassword"
            name="currentPassword"
            autoComplete="current-password"
            placeholder="Enter your current password."
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </Field>
      )}

      <Field>
        <Label htmlFor={item.value}>
          {isPassword ? "New password" : item.name}
        </Label>
        <ValueInput
          className={NO_RING}
          id={item.value}
          name={item.value}
          type={item.type}
          autoComplete={item.autoComplete}
          placeholder={item.formDescription}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-invalid={showTooShort}
          required
        />
        {showTooShort && (
          <p role="alert" className="text-destructive text-sm">
            Use at least {MIN_PASSWORD_LENGTH} characters.
          </p>
        )}
      </Field>

      {isPassword && (
        <Field>
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="Enter the new password again."
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            aria-invalid={showMismatch || confirmMissing}
            required
          />
          {(showMismatch || confirmMissing) && (
            <p role="alert" className="text-destructive text-sm">
              Passwords don’t match.
            </p>
          )}
        </Field>
      )}

      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}

      <DialogFooter>
        <DialogClose
          render={
            <Button type="button" variant="outline">
              Cancel
            </Button>
          }
        />
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </DialogFooter>
    </form>
  );
};

const WorkspaceItemRow = ({
  item,
  labelValue,
  onUserChange,
}: {
  item: WorkspaceItem;
  labelValue: string;
  onUserChange: (user: User) => void;
}) => {
  const [open, setOpen] = useState(false);

  const handleSave = async (value: string, currentPassword: string) => {
    const updated =
      item.value === "password"
        ? await updatePassword(currentPassword, value)
        : await updateProfile(item.value, value);

    onUserChange(updated);
    setOpen(false);
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-5">
        <span className="text-muted-foreground text-lg">{item.name}:</span>
        <span className="text-foreground text-lg">{labelValue}</span>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              variant="outline"
              aria-label={`Edit ${item.name.toLowerCase()}`}
              className="rounded-xl px-4 py-2 cursor-pointer">
              <Pencil />
            </Button>
          }
        />
        <DialogContent>
          <EditForm item={item} onSave={handleSave} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

function displayValue(user: User, field: string) {
  if (field === "password") {
    return user.passwordUpdatedAt
      ? `Updated at ${new Date(user.passwordUpdatedAt).toLocaleString()}`
      : "••••••••";
  }
  return user[field as "name" | "email" | "phone"] || "Not set";
}

const WorkspaceSetting = () => {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  const saveUser = (next: User) => {
    writeUserCookie(next);
    setUser(next);
  };

  useEffect(() => {
    let ignore = false;
    const cached = readUserCookie();

    Promise.resolve(cached ?? fetchUser())
      .then((data) => {
        if (ignore) return;
        if (cached) setUser(data);
        else saveUser(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (error)
    return (
      <p role="alert" className="text-destructive">
        {error}
      </p>
    );
  if (!user) return <p className="text-muted-foreground">Loading…</p>;

  return (
    <Card className="bg-primary/2 rounded-lg hover:shadow-md p-4">
      {workspaceItemList.map((item) => (
        <WorkspaceItemRow
          key={item.value}
          item={item}
          labelValue={displayValue(user, item.value)}
          onUserChange={saveUser}
        />
      ))}
    </Card>
  );
};

export default WorkspaceSetting;
