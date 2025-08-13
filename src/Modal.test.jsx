import { render, screen } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { Modal } from "./components/Modal/Modal.tsx";
import React from 'react';

describe("Modal (Portal)", () => {
  let modalRoot;
  
  beforeEach(() => {
    modalRoot = document.createElement("div");
    modalRoot.setAttribute("id", "modal-root");
    document.body.appendChild(modalRoot);
  });

  afterEach(() => {
    document.body.removeChild(modalRoot);
  });

  it("рендерится в #modal-root", () => {
    const mockLaunch = {
      mission_name: "Portal Mission",
      rocket: { rocket_name: "Falcon Heavy" },
      links: { mission_patch_small: "test.png" }, 
      details: "Details from portal",
    };

    render(<Modal launch={mockLaunch} />);
    
    const heading = screen.getByRole("heading", { name: /Portal Mission/i });
    
    expect(heading).toBeInTheDocument();
    
    expect(modalRoot).toContainElement(heading);
  });
});