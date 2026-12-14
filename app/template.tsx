import { ViewTransition, type ReactNode } from "react";

/** Wraps each page so that pages fade into one another; the header stays in place. */
export default function Template({ children }: { children: ReactNode }) {
  return <ViewTransition enter="page" exit="page" default="none"><main id="main">{children}</main></ViewTransition>;
}
