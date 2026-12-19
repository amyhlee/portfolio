import { describe, expect, it } from "vitest";
import { findPresetAnswer, preFilterQuestion } from "../guardrails";

describe("preset answers", () => {
  it.each([
    "What company was the stealth startup?",
    "What's the name of the fintech startup?",
    "Which company is the stealth startup?",
  ])("declines to name the NDA employer for %j", (question) => {
    expect(findPresetAnswer(question)).toMatch(
      /signed an NDA and cannot disclose/,
    );
  });

  it.each(["What's your favorite food?", "Favourite food?"])(
    "answers croissants for %j",
    (question) => {
      expect(findPresetAnswer(question)).toMatch(/^Croissants!/);
    },
  );

  it.each([
    "What did you build at the fintech startup?",
    "Tell me about the stealth startup",
    "What are you working on at GNOMI?",
  ])("leaves %j to the model", (question) => {
    expect(findPresetAnswer(question)).toBeUndefined();
  });
});

describe("preFilterQuestion", () => {
  it("still declines other personal questions", () => {
    expect(preFilterQuestion("What's your favorite movie?").allowed).toBe(
      false,
    );
    expect(preFilterQuestion("Are you married?").allowed).toBe(false);
  });

  it("allows questions about work", () => {
    expect(preFilterQuestion("What did you build with Stripe?").allowed).toBe(
      true,
    );
  });
});
