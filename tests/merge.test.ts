import { merge } from "../src/merge";

describe("merge", () => {
  test("should merge three collections in ascending order", () => {
    expect(merge([1, 3, 5], [2, 4, 6], [9, 7, 0])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 9,
    ]);
  });

  test("should handle empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("should handle duplicate numbers", () => {
    expect(merge([1, 2, 2], [2, 3], [5, 2, 1])).toEqual([
      1, 1, 2, 2, 2, 2, 3, 5,
    ]);
  });

  test("should handle negative numbers", () => {
    expect(merge([-5, -1, 3], [-4, 0, 2], [6, 1, -6])).toEqual([
      -6, -5, -4, -1, 0, 1, 2, 3, 6,
    ]);
  });
});
