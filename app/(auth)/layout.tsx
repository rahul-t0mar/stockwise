// app/(auth)/layout.tsx
import { Suspense, type ReactNode } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function RedirectIfSignedIn() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("sessionId")?.value;

  if (!sessionId) return null;

  let signedIn = false;
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
      headers: { Cookie: `sessionId=${sessionId}` },
      cache: "no-store",
    });
    signedIn = response.ok;
  } catch(error) {
    // Backend unreachable: fall through and show the sign-in form
    console.error("Auth check failed:", error);
  }

  // redirect() throws internally, so keep it outside the try/catch
  if (signedIn) redirect("/dashboard");

  return null;
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      {children}
    </>
  );
}
