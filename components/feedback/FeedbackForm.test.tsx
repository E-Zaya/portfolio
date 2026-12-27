import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { parseFeedback } from "@/lib/feedback";
import FeedbackForm from "./FeedbackForm";

describe("FeedbackForm の返信先", () => {
  it("server が断る形は、送る前に欄で止める", () => {
    const { container } = render(<FeedbackForm locale="mn" app="typemon-android" />);
    const field = container.querySelector<HTMLInputElement>('input[name="email"]')!;
    for (const email of ["", "you@example.com", "a.b+c@mail.example.mn", "you", "you@example", "you@@example.com"]) {
      field.value = email;
      const taken = parseFeedback({ app: "typemon-android", message: "x", email }).ok;
      expect(field.checkValidity(), email).toBe(taken);
    }
  });
});
