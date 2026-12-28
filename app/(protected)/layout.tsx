import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import Sidebar from "@/components/others/Sidebar";
import Navbar from "@/components/others/Navbar";

const BYPASS_AUTH = false;

async function AuthGate({ children }: { children: ReactNode }) {
  if (!BYPASS_AUTH) {
    const cookieStore = await cookies();
    const token = (await cookies()).get("token")?.value;
    if (!token) redirect("/sign-in");

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/me`, {
      headers: {
        Cookie: `token=${encodeURIComponent(token)}`,
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) redirect("/sign-in");

    return <>{children}</>;
  }
}

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <Navbar />
        <div className="flex-1 overflow-y-auto">
          <Suspense fallback={<p className="p-6">Loading…</p>}>
            <AuthGate>{children}</AuthGate>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
