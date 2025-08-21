"use client"

import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { InputField } from "./index"
import jest from "jest" // Importing jest to fix the undeclared variable error

describe("InputField", () => {
  it("renders with basic props", () => {
    render(<InputField placeholder="Test placeholder" />)
    expect(screen.getByPlaceholderText("Test placeholder")).toBeInTheDocument()
  })

  it("renders with label", () => {
    render(<InputField label="Test Label" placeholder="Test" />)
    expect(screen.getByLabelText("Test Label")).toBeInTheDocument()
  })

  it("renders helper text", () => {
    render(<InputField helperText="Helper text" />)
    expect(screen.getByText("Helper text")).toBeInTheDocument()
  })

  it("renders error message", () => {
    render(<InputField errorMessage="Error message" invalid />)
    expect(screen.getByText("Error message")).toBeInTheDocument()
    expect(screen.getByRole("alert")).toBeInTheDocument()
  })

  it("handles controlled input", async () => {
    const user = userEvent.setup()
    const handleChange = jest.fn()

    render(<InputField value="test" onChange={handleChange} />)

    const input = screen.getByDisplayValue("test")
    await user.type(input, "ing")

    expect(handleChange).toHaveBeenCalled()
  })

  it("handles uncontrolled input", async () => {
    const user = userEvent.setup()

    render(<InputField placeholder="Test" />)

    const input = screen.getByPlaceholderText("Test")
    await user.type(input, "testing")

    expect(input).toHaveValue("testing")
  })

  it("shows clear button when enabled and has value", () => {
    render(<InputField showClearButton value="test" />)
    expect(screen.getByLabelText("Clear input")).toBeInTheDocument()
  })

  it("clears input when clear button is clicked", async () => {
    const user = userEvent.setup()
    const handleChange = jest.fn()

    render(<InputField showClearButton value="test" onChange={handleChange} />)

    const clearButton = screen.getByLabelText("Clear input")
    await user.click(clearButton)

    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        target: expect.objectContaining({ value: "" }),
      }),
    )
  })

  it("toggles password visibility", async () => {
    const user = userEvent.setup()

    render(<InputField type="password" showPasswordToggle />)

    const input = screen.getByRole("textbox", { hidden: true })
    const toggleButton = screen.getByLabelText("Show password")

    expect(input).toHaveAttribute("type", "password")

    await user.click(toggleButton)

    expect(input).toHaveAttribute("type", "text")
    expect(screen.getByLabelText("Hide password")).toBeInTheDocument()
  })

  it("shows loading spinner when loading", () => {
    render(<InputField loading />)
    expect(screen.getByRole("textbox")).toBeDisabled()
  })

  it("is disabled when disabled prop is true", () => {
    render(<InputField disabled />)
    expect(screen.getByRole("textbox")).toBeDisabled()
  })

  it("applies correct variant classes", () => {
    const { rerender } = render(<InputField variant="outlined" />)
    let input = screen.getByRole("textbox")
    expect(input).toHaveClass("border-input")

    rerender(<InputField variant="filled" />)
    input = screen.getByRole("textbox")
    expect(input).toHaveClass("bg-muted")

    rerender(<InputField variant="ghost" />)
    input = screen.getByRole("textbox")
    expect(input).toHaveClass("bg-transparent")
  })

  it("applies correct size classes", () => {
    const { rerender } = render(<InputField size="sm" />)
    let input = screen.getByRole("textbox")
    expect(input).toHaveClass("h-8")

    rerender(<InputField size="md" />)
    input = screen.getByRole("textbox")
    expect(input).toHaveClass("h-10")

    rerender(<InputField size="lg" />)
    input = screen.getByRole("textbox")
    expect(input).toHaveClass("h-12")
  })

  it("has proper accessibility attributes", () => {
    render(<InputField label="Test Label" helperText="Helper text" errorMessage="Error message" invalid />)

    const input = screen.getByRole("textbox")
    expect(input).toHaveAttribute("aria-invalid", "true")
    expect(input).toHaveAttribute("aria-describedby")
  })
})
