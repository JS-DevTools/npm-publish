import { describe, expect, it } from "vitest";

import type { NpmPublishPackageData } from "../../npm/index.js";
import * as subject from "../get-package-publish-data.js";

describe("getPackagePublishData", () => {
  const packagePublishData = {
    id: "fizzbuzz@1.2.3",
    files: [{ path: "package.json", size: 42 }],
  } satisfies NpmPublishPackageData;

  it("should return top-level publish data", () => {
    const result = subject.getPackagePublishData(
      "fizzbuzz",
      packagePublishData
    );

    expect(result).toEqual(packagePublishData);
  });

  it("should return publish data nested under the package name", () => {
    const result = subject.getPackagePublishData("fizzbuzz", {
      fizzbuzz: packagePublishData,
    });

    expect(result).toEqual(packagePublishData);
  });

  it("should return undefined if npm did not publish", () => {
    const result = subject.getPackagePublishData("fizzbuzz", undefined);

    expect(result).toBe(undefined);
  });
});
