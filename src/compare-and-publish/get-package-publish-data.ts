import type { NpmPublishData, NpmPublishPackageData } from "../npm/index.js";

/**
 * Get a package's data from the output of `npm publish --json`.
 *
 * @param name The package name.
 * @param publishData The parsed output of `npm publish --json`.
 * @returns The package's publish data.
 */
export function getPackagePublishData(
  name: string,
  publishData: NpmPublishData | undefined
): NpmPublishPackageData | undefined {
  if (publishData === undefined || isPackagePublishData(publishData)) {
    return publishData;
  }

  return publishData[name];
}

/**
 * Check whether `npm publish --json` output is at the top level, as in npm
 * <11.19.
 *
 * @param publishData The parsed output of `npm publish --json`.
 * @returns True if the output is not nested under the package name.
 */
function isPackagePublishData(
  publishData: NpmPublishData
): publishData is NpmPublishPackageData {
  return typeof publishData.id === "string";
}
