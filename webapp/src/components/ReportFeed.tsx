"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/FormMessage";
import { ReportItem } from "@/components/ReportItem";
import type { ReportGroup } from "@/lib/reports";

type ReportFeedProps = {
  groups: ReportGroup[];
  hasMore: boolean;
  loadingMore: boolean;
  moreFailed: boolean;
  onLoadMore: () => void;
};

export function ReportFeed({ groups, hasMore, loadingMore, moreFailed, onLoadMore }: ReportFeedProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  const total = groups.reduce((sum, group) => sum + group.reports.length, 0);

  useEffect(() => {
    const onScroll = () => setHasScrolled(true);
    window.addEventListener("scroll", onScroll, { once: true, passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const element = sentinel.current;
    if (!element || !hasMore || !hasScrolled || loadingMore || moreFailed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMore();
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
    // onLoadMore changes on every render, but it only needs the latest list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMore, hasScrolled, loadingMore, moreFailed, total]);

  return (
    <>
      {groups.map((group) => (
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
        {moreFailed && <FormMessage>Could not load more reports. Try again.</FormMessage>}
        {hasMore && (
          <Button type="button" variant="outline" onClick={onLoadMore} disabled={loadingMore}>
            {loadingMore ? "Loading..." : "Load more"}
          </Button>
        )}
        <p role="status" className="text-sm text-muted-foreground">
          {hasMore
            ? `Showing ${total} reports.`
            : `You have reached the end. ${total} reports.`}
        </p>
      </div>
    </>
  );
}
