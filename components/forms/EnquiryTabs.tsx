"use client";

import { startTransition, useState, useSyncExternalStore, ViewTransition } from "react";
import { CourseForm } from "./CourseForm";
import { WorkForm } from "./WorkForm";

type Tab = "course" | "project";
const tabs: { id: Tab; label: string }[] = [
  { id: "course", label: "Course enquiry" },
  { id: "project", label: "Work enquiry" },
];

const subscribe = () => () => {};
const linkAsksForWork = () =>
  window.location.hash === "#work" || ["project", "work"].includes(new URLSearchParams(window.location.search).get("form") ?? "");

/** Both forms in tabs. /contact#work (or ?form=project) opens the work enquiry. */
export function EnquiryTabs() {
  const fromLink = useSyncExternalStore(subscribe, linkAsksForWork, () => false);
  const [picked, setPicked] = useState<Tab | null>(null);
  const active = picked ?? (fromLink ? "project" : "course");

  return (
    <>
      <div className="tabs" role="tablist" data-active={active}>
        {tabs.map(({ id, label }) => (
          <button key={id} type="button" className={`tab${id === active ? " is-active" : ""}`} role="tab" aria-selected={id === active} onClick={() => startTransition(() => setPicked(id))}>{label}</button>
        ))}
        <span className="tabs__indicator" aria-hidden="true" />
      </div>
      <ViewTransition>
        <div>
          <CourseForm hidden={active !== "course"} />
          <WorkForm hidden={active !== "project"} />
        </div>
      </ViewTransition>
    </>
  );
}
