import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function AuthLayout({ children }: {children: ReactNode}) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("sessionId")?.value;

  if (sessionId) {
    const response = await fetch(
      `${process.env.BACKEND_URL}/api/auth/me`,
      {
        headers: {
          Cookie: `sessionId=${sessionId}`,
        },
        cache: "no-store",
      }
    );

    if (response.ok) {
      redirect("/dashboard");
    }
  }

  return <>{children}</>;
}