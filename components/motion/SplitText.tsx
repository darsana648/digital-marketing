import { Children, Fragment, isValidElement, type ReactNode } from "react";

type Props = { as?: "h1" | "h2"; className?: string; children: ReactNode };

const textOf = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (isValidElement<{ children?: ReactNode; "aria-hidden"?: unknown }>(node)) {
    return node.props["aria-hidden"] ? "" : Children.toArray(node.props.children).map(textOf).join("");
  }
  return "";
};

/** Children.toArray, but also looking inside <>...</> */
const flatten = (node: ReactNode): ReactNode[] =>
  Children.toArray(node).flatMap((child) =>
    isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment ? flatten(child.props.children) : [child]);

/**
 * A heading whose words slide up one after another when it scrolls into view.
 * Wrap the accent words in <em className="it">. Anything marked aria-hidden
 * (the photo pill in the home headline) is left as it is.
 */
export function SplitText({ as: Tag = "h2", className = "", children }: Props) {
  const parts = flatten(children);
  let index = 0;

  const words = (text: string, key: number, accent?: string) =>
    text.split(/(\s+)/).filter(Boolean).map((part, n) => {
      if (/^\s+$/.test(part)) return " ";
      return (
        <span className="w" key={`${key}-${n}`}>
          <span className={accent} style={{ "--i": index++ }}>{part}</span>
        </span>
      );
    });

  return (
    <Tag className={`${className} split-words`} aria-label={parts.map(textOf).join("").replace(/\s+/g, " ").trim()}>
      {parts.map((part, key) => {
        if (typeof part === "string") return words(part, key);
        if (isValidElement<{ className?: string; "aria-hidden"?: unknown }>(part) && !part.props["aria-hidden"]) {
          return words(textOf(part), key, part.props.className);
        }
        return part;
      })}
    </Tag>
  );
}
