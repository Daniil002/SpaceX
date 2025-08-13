import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "./App";
import React from 'react';

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () =>
        Promise.resolve([
          {
            mission_name: "Test Mission",
            rocket: { rocket_name: "Falcon 9" },
            links: { mission_patch_small: "test.png" },
            details: "Some mission details",
          },
        ]),
    })
  );
});

describe("App", () => {
  it("загружает и отображает карточки", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Test Mission")).toBeInTheDocument();
    });
  });

  it("открывает модалку при клике на 'See more'", async () => {
  const modalRoot = document.createElement('div');
  modalRoot.setAttribute('id', 'modal-root');
  document.body.appendChild(modalRoot);

  render(<App />);

  await waitFor(() => {
    expect(screen.getByText("Test Mission")).toBeInTheDocument();
  });

  fireEvent.click(screen.getByText(/See more/i));

  await waitFor(() => {
    expect(screen.getByText(/Some mission details/i)).toBeInTheDocument();
  });

  document.body.removeChild(modalRoot);
});
});
