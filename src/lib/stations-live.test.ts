import { describe, expect, it } from "vitest";
import type { LeagueEvent } from "@/app/interfaces/league";
import { stationInfo } from "./stations-live";

const event = (
  distanceUnit: string,
  stations: Record<string, unknown>[],
): LeagueEvent => ({ id: "e1", formatConfig: { distanceUnit, stations } });

describe("stationInfo distances", () => {
  it("shows standard distances from the viewer's own list, not converted", () => {
    const e = event("m", [{ key: "S1", putts: 5, weight: 1, distanceIndex: 0 }]);
    expect(stationInfo(e, "ft")[0].distance).toBe("13ft");
    expect(stationInfo(e, "m")[0].distance).toBe("4m");
    expect(stationInfo(e)[0].distance).toBe("4m");
  });

  it("uses the event's unit for standard distances when no viewer unit is set", () => {
    const e = event("feet", [{ key: "S1", putts: 5, weight: 1, distanceIndex: 2 }]);
    expect(stationInfo(e)[0].distance).toBe("20ft");
  });

  it("converts custom distances to the viewer's unit", () => {
    const e = event("m", [{ key: "S1", putts: 5, weight: 1, customDistance: "10" }]);
    expect(stationInfo(e)[0].distance).toBe("10m");
    expect(stationInfo(e, "ft")[0].distance).not.toBe("10m");
    expect(stationInfo(e, "ft")[0].distance).toMatch(/ft$/);
  });
});
