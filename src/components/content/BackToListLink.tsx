"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { rememberedListHref } from "@/hooks/useUrlPage";

const subscribe = () => () => {};

/**
 * The "← All labs" / "← All writing" link on an item page. It points at the
 * page of the list the reader came from (see `useUrlPage`), so it behaves like
 * the back button. The server render, and a reader who arrived from
 * elsewhere, get the plain list URL.
 */
export default function BackToListLink({
  path,
  className,
  children,
}: {
  path: string;
  className?: string;
  children: React.ReactNode;
}) {
  const href = useSyncExternalStore(
    subscribe,
    () => rememberedListHref(path),
    () => path,
  );

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
