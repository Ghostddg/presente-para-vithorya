import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LetterExperience } from "@/components/letter/letter-experience";

describe("Letter experience", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("does not load or autoplay the optional music before a visitor asks for it", () => {
    const { container } = render(<LetterExperience />);
    const audio = container.querySelector("audio");

    expect(audio).not.toBeNull();
    expect(audio).toHaveAttribute("preload", "none");
    expect(audio).not.toHaveAttribute("autoplay");
    expect(audio?.paused).toBe(true);
  });

  it("opens the envelope, reveals the complete letter and saves affection without asking for a response", () => {
    render(<LetterExperience />);

    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(screen.getByTestId("envelope")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(2400));
    fireEvent.click(screen.getByRole("button", { name: "Ler minha carta" }));

    expect(screen.getByRole("heading", { name: "Oi, Vi." })).toBeInTheDocument();
    expect(
      screen.getByText("E você acabou despertando a minha.", { exact: true }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Guardar esse carinho ♡" }));
    expect(screen.getByRole("button", { name: "Carinho guardado ♡" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Que este cantinho guarde só a parte bonita deste momento.",
    );
  });
});
