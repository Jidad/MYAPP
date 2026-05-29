import { render, screen } from "@testing-library/react";
import App from "./App";

// Test 1: Check the main heading renders
test("renders app title", () => {
  render(<App />);
  const heading = screen.getByText(/My CI\/CD App/i);
  expect(heading).toBeInTheDocument();
});

// Test 2: Check the deployment badge is visible
test("shows deployment badge", () => {
  render(<App />);
  const badge = screen.getByText(/Deployed via CI\/CD/i);
  expect(badge).toBeInTheDocument();
});

// Test 3: Check all three feature cards render
test("renders all three feature cards", () => {
  render(<App />);
  expect(screen.getByText(/Auto Deploy/i)).toBeInTheDocument();
  expect(screen.getByText(/Auto Test/i)).toBeInTheDocument();
  expect(screen.getByText(/Cloud Hosted/i)).toBeInTheDocument();
});
