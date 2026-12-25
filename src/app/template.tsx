import { ViewTransition } from "react";

// Remounts on every navigation, so the old page slides out and the new one slides in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition enter="page" exit="page" default="none">{children}</ViewTransition>;
}
