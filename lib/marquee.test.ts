import { describe, expect, it } from "vitest";
import { marqueeDuration, marqueeRun, topicLength } from "./marquee";

const topics = ["Engineering", "Frontend", "Game dev"];
const cycle = topics.reduce((sum, t) => sum + topicLength(t), 0);

describe("marqueeRun", () => {
  it("repeats the list until it is at least minChars long", () => {
    const run = marqueeRun(topics, 100);
    const chars = run.reduce((sum, t) => sum + topicLength(t), 0);
    expect(chars).toBeGreaterThanOrEqual(100);
    expect(chars - cycle).toBeLessThan(100);
  });

  it("only repeats whole cycles so the pattern never breaks", () => {
    const run = marqueeRun(topics, 100);
    expect(run.length % topics.length).toBe(0);
    run.forEach((topic, i) => expect(topic).toBe(topics[i % topics.length]));
  });

  it("keeps at least one copy when the list is already long enough", () => {
    expect(marqueeRun(topics, 1)).toEqual(topics);
  });

  it("returns nothing for an empty list", () => {
    expect(marqueeRun([], 500)).toEqual([]);
  });
});

describe("marqueeDuration", () => {
  it("scales with the run length so the speed stays constant", () => {
    const short = marqueeRun(topics, 1);
    const long = marqueeRun(topics, 1000);
    const speed = (run: string[]) => run.reduce((s, t) => s + topicLength(t), 0) / marqueeDuration(run, 3);
    expect(speed(short)).toBeCloseTo(3, 0);
    expect(speed(long)).toBeCloseTo(3, 0);
  });
});
