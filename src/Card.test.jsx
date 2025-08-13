import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Card } from "./components/Card/Card.tsx";
import React from 'react';


describe("Card", () => {
  it("отображает данные запуска", () => {
    const mockLaunch = {
      mission_name: "Mission Alpha",
      rocket: { rocket_name: "RocketX" },
      links: { mission_patch_small: "image.png" },
    };

    const mockClick = vi.fn();

    render(<Card launch={mockLaunch} onSeeMore={mockClick} />);

    expect(screen.getByText("Mission Alpha")).toBeInTheDocument();
    expect(screen.getByText("RocketX")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("src", "image.png");
  });

  it("вызывает onSeeMore при клике", () => {
    const mockLaunch = {
      mission_name: "Mission Alpha",
      rocket: { rocket_name: "RocketX" },
      links: { mission_patch_small: "image.png" },
    };

    const mockClick = vi.fn();

    render(<Card launch={mockLaunch} onSeeMore={mockClick} />);
    fireEvent.click(screen.getByText(/See more/i));

    expect(mockClick).toHaveBeenCalled();
  });
});
