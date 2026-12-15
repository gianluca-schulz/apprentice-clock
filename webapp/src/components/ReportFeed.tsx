"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ReportItem } from "@/components/ReportItem";
import type { MadeUpReportGroup } from "@/lib/made-up-data";

const PAGE_SIZE = 8;

// The reports, grouped by month, but only a few at first. More are added when the person
// scrolls to the bottom (like on social media), or presses "Load more".
// It is a client component, because it remembers how many reports are shown (useState)
// and watches the scrolling (IntersectionObserver).
export function ReportFeed({ groups }: { groups: MadeUpReportGroup[] }) {
  const [count, setCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  // Becomes true when the person scrolls for the first time. Before that, nothing loads by itself,
  // so the list starts with exactly PAGE_SIZE reports, even on a tall screen.
  const [hasScrolled, setHasScrolled] = useState(false);

  const total = groups.reduce((sum, group) => sum + group.reports.length, 0);
  const hasMore = count < total;

  // Take reports from the groups until "count" is reached.
  // "used" is how many reports the groups in front already took.
  const visibleGroups = groups.reduce<{ groups: MadeUpReportGroup[]; used: number }>(
    (result, group) => {
      const reports = group.reports.slice(0, Math.max(count - result.used, 0));
      return {
        groups: reports.length > 0 ? [...result.groups, { ...group, reports }] : result.groups,
        used: result.used + reports.length,
      };
    },
    { groups: [], used: 0 },
  ).groups;

  function loadMore() {
    if (loading || !hasMore) return;
    setLoading(true);
    // Made-up waiting time, so the loading state can be seen. The real call to the backend comes later.
    setTimeout(() => {
      setCount((current) => current + PAGE_SIZE);
      setLoading(false);
    }, 400);
  }

  useEffect(() => {
    const onScroll = () => setHasScrolled(true);
    window.addEventListener("scroll", onScroll, { once: true, passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // When the invisible element at the bottom comes into view (200px early), and the person
  // has scrolled, load more. Without scrolling, the "Load more" button does the job.
  useEffect(() => {
    const element = sentinel.current;
    if (!element || !hasMore || !hasScrolled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
    // loadMore changes on every render, but it only needs the latest "loading" and "count".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMore, hasScrolled, loading, count]);

  return (
    <>
      {visibleGroups.map((group) => (
        <Card key={group.month} className="mt-6">
          <CardHeader>
            <h2 className="text-xl font-bold">{group.month}</h2>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-2">
              {group.reports.map((report) => (
                <ReportItem key={report.id} report={report} />
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}

      <div ref={sentinel} className="mt-8 grid justify-items-center gap-3">
        {hasMore && (
          <Button type="button" variant="outline" onClick={loadMore} disabled={loading}>
            {loading ? "Loading..." : "Load more"}
          </Button>
        )}
        <p role="status" className="text-sm text-muted-foreground">
          {loading
            ? "Loading more reports..."
            : hasMore
              ? `Showing ${count} of ${total} reports.`
              : `You have reached the end. ${total} reports.`}
        </p>
      </div>
    </>
  );
}
