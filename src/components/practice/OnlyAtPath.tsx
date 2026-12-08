"use client";

import { usePathname } from "next/navigation";

// A layout also wraps its child routes; this keeps a block on one page only.
export default function OnlyAtPath({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  return usePathname() === path ? children : null;
}
