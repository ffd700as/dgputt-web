import { describe, expect, it } from "vitest";
import { getStationDistance, type StationDef } from "./stations-utils";

const station = (s: Partial<StationDef>): StationDef => ({ key: "S1", putts: 5, weight: 1, ...s });

describe("getStationDistance", () => {
  it("reads standard distances from the app's list, starting at 4 m / 13 ft", () => {
    expect(getStationDistance(station({ distanceIndex: 0 }), "m")).toBe("4m");
    expect(getStationDistance(station({ distanceIndex: 1 }), "m")).toBe("5m");
    expect(getStationDistance(station({ distanceIndex: 6 }), "m")).toBe("10m");
    expect(getStationDistance(station({ distanceIndex: 0 }), "ft")).toBe("13ft");
    expect(getStationDistance(station({ distanceIndex: 2 }), "ft")).toBe("20ft");
    expect(getStationDistance(station({ distanceIndex: 11 }), "ft")).toBe("50ft");
  });

  it("returns null for no distance or an index past the list", () => {
    expect(getStationDistance(station({ distanceIndex: -1 }), "m")).toBeNull();
    expect(getStationDistance(station({ distanceIndex: 12 }), "m")).toBeNull();
    expect(getStationDistance(station({}), "m")).toBeNull();
  });

  it("shows custom distances as typed", () => {
    expect(getStationDistance(station({ customDistance: "7.5" }), "m")).toBe("7.5m");
  });
});
