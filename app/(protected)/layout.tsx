import { Sidebar } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("sessionId")?.value;

  if (!sessionId) {
    redirect("/sign-in");
  }

  const response = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
    headers: {
      Cookie: `sessionId=${sessionId}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    redirect("/sign-in");
  }

  return <ProtectedLayout>
    <Sidebar />
    {children}
    </ProtectedLayout>;
}
