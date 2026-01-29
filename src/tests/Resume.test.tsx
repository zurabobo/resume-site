// import { render, screen } from "@testing-library/react";
// import { Resume } from "../components/Resume.tsx";
// import { useResumeStore } from "../stores/resumeStore.ts";
// import { describe, it, expect, vi } from "vitest";

// vi.mock("../stores/resumeStore.ts");

// describe("Resume Component", () => {
//   it("renders name", () => {
//     (useResumeStore as any).mockReturnValue({ data: { name: "Test Name" } });
//     render(<Resume />);
//     expect(screen.getByText("Test Name")).toBeInTheDocument();
//   });
// });