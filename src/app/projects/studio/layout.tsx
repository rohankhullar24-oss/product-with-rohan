import type { ReactNode } from "react";
import StudioNav from "@/components/studio/StudioNav";
import StudioSchema from "@/components/studio/StudioSchema";

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <StudioSchema />
      <StudioNav />
      {children}
    </div>
  );
}
