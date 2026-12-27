import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  TRANSLATION_NOTICE_ATTRIBUTE,
  TRANSLATION_NOTICE_KEY,
} from "@/lib/translation-notice";
import TranslationNotice from "./TranslationNotice";

describe("TranslationNotice", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.removeAttribute(TRANSLATION_NOTICE_ATTRIBUTE);
  });

  it("stays out of the Japanese pages, which are the original text", () => {
    const { container } = render(<TranslationNotice locale="ja" />);
    expect(container).toBeEmptyDOMElement();
  });

  it.each([
    ["en", "Close"],
    ["mn", "Хаах"],
  ] as const)("remembers that a visitor closed it (%s)", async (locale, close) => {
    render(<TranslationNotice locale={locale} />);
    await userEvent.click(screen.getByRole("button", { name: close }));
    expect(document.documentElement).toHaveAttribute(
      TRANSLATION_NOTICE_ATTRIBUTE,
      "closed",
    );
    expect(localStorage.getItem(TRANSLATION_NOTICE_KEY)).toBe("closed");
  });

  it("still closes when the browser refuses to store", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    render(<TranslationNotice locale="en" />);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(document.documentElement).toHaveAttribute(
      TRANSLATION_NOTICE_ATTRIBUTE,
      "closed",
    );
  });
});
