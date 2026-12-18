import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("react-component-library", () => ({
  Button: ({ label }: any) => <button>{label}</button>,

  Card: ({ heading, children }: any) => (
    <div>
      <h3>{heading}</h3>
      {children}
    </div>
  ),
}));

test("renders portfolio sections", () => {
  render(<App />);

  expect(screen.getByText("Christopher Tabios")).toBeInTheDocument();
  expect(screen.getByText("My Work")).toBeInTheDocument();
  expect(screen.getByText("My Skills")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Resources" })).toBeInTheDocument();
  expect(screen.getByText("Developer Setup")).toBeInTheDocument();
});