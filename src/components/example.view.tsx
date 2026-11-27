"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { NormalizedPrecisionReadout } from "@/core/example";

type ExampleViewStatus = "empty" | "loading" | "error" | "active";

export interface ExampleViewProps {
  readonly status: ExampleViewStatus;
  readonly readout: NormalizedPrecisionReadout | null;
  readonly errorMessage?: string;
  readonly onStep?: (delta: number) => void;
}

export function ExampleView({
  status,
  readout,
  errorMessage,
  onStep,
}: ExampleViewProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            Zone 4 Reference
          </Badge>
          <CardTitle className="font-heading text-base font-medium">
            {readout ? readout.label : "Precision Socket"}
          </CardTitle>
          <CardDescription>
            Headless core logic rendered by a dumb UI view.
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Hide ratio" : "Show ratio"}
        </Button>
      </CardHeader>

      <CardContent>
        {status === "loading" && (
          <p className="text-sm text-muted-foreground">Computing readout…</p>
        )}

        {status === "empty" && (
          <p className="text-sm text-muted-foreground">No sample loaded.</p>
        )}

        {status === "error" && (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage ?? "Unexpected error."}
          </p>
        )}

        {status === "active" && readout && (
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="font-heading text-2xl font-semibold tracking-tight tabular-nums">
                {readout.formatted}
              </span>
              {expanded && (
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  ratio {(readout.ratio * 100).toFixed(1)}%
                </span>
              )}
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full border border-border bg-muted">
              <div
                className="h-full bg-primary transition-all duration-200"
                style={{ width: `${Math.round(readout.ratio * 100)}%` }}
              />
            </div>

            {onStep && (
              <div className="flex items-center gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="tabular-nums"
                  onClick={() => onStep(-5)}
                >
                  −5
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="tabular-nums"
                  onClick={() => onStep(5)}
                >
                  +5
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
