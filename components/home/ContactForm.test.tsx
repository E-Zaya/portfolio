import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "@/lib/i18n";
import ContactForm from "./ContactForm";

describe("ContactForm", () => {
  let fetchMock: ReturnType<typeof vi.fn>;
  const submitLabel = getMessages("ja").contact.form.submit;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("lets the visitor edit a carried-over project before submitting", async () => {
    render(
      <ContactForm
        locale="ja"
        initialMessage="参考にしたい実績：OdooTech Time"
      />,
    );
    const field = screen.getByLabelText("お問い合わせ内容");
    expect(field).toHaveValue("参考にしたい実績：OdooTech Time");
    const user = userEvent.setup();
    await user.clear(field);
    await user.type(field, "自分のお店向けに相談したいです");
    expect(field).toHaveValue("自分のお店向けに相談したいです");
  });

  it("shows the feedback window only for app support, preselected from an app page", async () => {
    render(<ContactForm locale="ja" initialTopic="app" />);
    expect(screen.getByLabelText("ご用件")).toHaveValue("app");
    expect(screen.getByRole("link", { name: "Feedback を送る" })).toHaveAttribute(
      "href",
      "/ja/feedback",
    );
    await userEvent.setup().selectOptions(screen.getByLabelText("ご用件"), "その他");
    expect(screen.queryByRole("link", { name: "Feedback を送る" })).toBeNull();
  });

  it("Form field haragdaj baigaa eseh.", () => {
    render(<ContactForm locale="ja" />);

    expect(screen.getByLabelText("お名前")).toBeInTheDocument();
    expect(screen.getByLabelText("メールアドレス")).toBeInTheDocument();
    expect(screen.getByLabelText("お問い合わせ内容")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: submitLabel })).toBeInTheDocument();
  });

  it("Form input hiij bolj baigaa eseh.", async () => {
    const user = userEvent.setup();

    render(<ContactForm locale="ja" />);

    await user.type(screen.getByLabelText("お名前"), "山田太郎");
    await user.type(screen.getByLabelText("メールアドレス"), "test@example.com");
    await user.type(screen.getByLabelText("お問い合わせ内容"), "お問い合わせ内容です");

    expect(screen.getByLabelText("お名前")).toHaveValue("山田太郎");
    expect(screen.getByLabelText("メールアドレス")).toHaveValue("test@example.com");
    expect(screen.getByLabelText("お問い合わせ内容")).toHaveValue("お問い合わせ内容です");
  });

  it(" Succesffully sent bolson uyd API ruu aguulgiig uvuulj , Success message haruulj baigaa eseh.", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });

    render(<ContactForm locale="ja" />);

    await user.type(screen.getByLabelText("お名前"), "山田太郎");
    await user.type(screen.getByLabelText("メールアドレス"), "test@example.com");
    await user.type(screen.getByLabelText("お問い合わせ内容"), "お問い合わせ内容です");
    await user.selectOptions(screen.getByLabelText("ご用件"), "業務委託・採用");
    await user.click(screen.getByRole("button", { name: submitLabel }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "山田太郎",
          email: "test@example.com",
          message: "お問い合わせ内容です",
          topic: "work",
          company: "",
        }),
      });
    });

    expect(await screen.findByText("メッセージを送信しました。")).toBeInTheDocument();
  });

  it("Send aldaa zaaval Error message haruulah.", async () => {
    const user = userEvent.setup();
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({ ok: false, error: "Failed to send email." }),
    });

    render(<ContactForm locale="ja" />);

    await user.type(screen.getByLabelText("お名前"), "山田太郎");
    await user.type(screen.getByLabelText("メールアドレス"), "test@example.com");
    await user.type(screen.getByLabelText("お問い合わせ内容"), "お問い合わせ内容です");
    await user.click(screen.getByRole("button", { name: submitLabel }));

    expect(
      await screen.findByText(
        "送信に失敗しました。時間をおいてもう一度お試しください。",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText("Failed to send email.")).not.toBeInTheDocument();
  });
});
