import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { exampleFixtures } from "@/components/example.fixtures";
import { ExampleView } from "@/components/example.view";

describe("ExampleView Zero-Provider Isolation Cage", () => {
  it("renders all fixture states with zero React context, theme, router, or store providers", () => {
    const emptyHtml = renderToStaticMarkup(
      <ExampleView {...exampleFixtures.empty} />,
    );
    expect(emptyHtml).toContain("No sample loaded.");

    const loadingHtml = renderToStaticMarkup(
      <ExampleView {...exampleFixtures.loading} />,
    );
    expect(loadingHtml).toContain("Computing readout");

    const errorHtml = renderToStaticMarkup(
      <ExampleView {...exampleFixtures.error} />,
    );
    expect(errorHtml).toContain("Unable to compute precision readout.");

    const activeHtml = renderToStaticMarkup(
      <ExampleView {...exampleFixtures.active} />,
    );
    expect(activeHtml).toContain("Damping");
    expect(activeHtml).toContain("64.00 %");
  });
});
