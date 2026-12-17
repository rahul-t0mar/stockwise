import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import Sidebar from "@/components/others/Sidebar";
import Navbar from "@/components/others/Navbar";
const BYPASS_AUTH = process.env.NODE_ENV === "development";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (!BYPASS_AUTH) {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("sessionId")?.value;

    if (!sessionId) {
      redirect("/sign-in");
    }

    const response = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
      headers: { Cookie: `sessionId=${sessionId}` },
      cache: "no-store",
    });

    if (!response.ok) {
      redirect("/sign-in");
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}
