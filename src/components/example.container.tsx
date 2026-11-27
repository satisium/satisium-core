"use client";

import { useState } from "react";
import { ExampleView } from "@/components/example.view";
import { exampleFixtures } from "@/components/example.fixtures";
import { normalizePrecisionSample } from "@/core/example";

export function ExampleContainer() {
  const [value, setValue] = useState(64);
  const readout = normalizePrecisionSample({
    label: "Damping",
    value,
    unit: "%",
  });

  return (
    <ExampleView
      status={exampleFixtures.active.status}
      readout={readout}
      onStep={(delta) =>
        setValue((prev) => Math.min(100, Math.max(0, prev + delta)))
      }
    />
  );
}
