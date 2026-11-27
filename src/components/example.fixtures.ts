import type { ExampleViewProps } from "@/components/example.view";

export const exampleFixtures: Record<
  "empty" | "loading" | "error" | "active",
  ExampleViewProps
> = {
  empty: {
    status: "empty",
    readout: null,
  },
  loading: {
    status: "loading",
    readout: null,
  },
  error: {
    status: "error",
    readout: null,
    errorMessage: "Unable to compute precision readout.",
  },
  active: {
    status: "active",
    readout: {
      label: "Damping",
      formatted: "64.00 %",
      ratio: 0.64,
    },
  },
};
