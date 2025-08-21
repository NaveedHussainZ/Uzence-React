import type { Meta, StoryObj } from "@storybook/react"
import { InputField } from "./index"

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["filled", "outlined", "ghost"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    type: {
      control: { type: "select" },
      options: ["text", "email", "password", "number", "tel", "url"],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
}

export const WithLabel: Story = {
  args: {
    label: "Email Address",
    placeholder: "Enter your email",
    type: "email",
  },
}

export const WithHelperText: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    helperText: "Must be at least 3 characters long",
  },
}

export const WithError: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    invalid: true,
    errorMessage: "Password must be at least 8 characters",
  },
}

export const Variants: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField variant="outlined" placeholder="Outlined variant" label="Outlined" />
      <InputField variant="filled" placeholder="Filled variant" label="Filled" />
      <InputField variant="ghost" placeholder="Ghost variant" label="Ghost" />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField size="sm" placeholder="Small size" label="Small" />
      <InputField size="md" placeholder="Medium size" label="Medium" />
      <InputField size="lg" placeholder="Large size" label="Large" />
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField placeholder="Normal state" label="Normal" />
      <InputField placeholder="Disabled state" label="Disabled" disabled />
      <InputField placeholder="Loading state" label="Loading" loading />
      <InputField placeholder="Invalid state" label="Invalid" invalid errorMessage="This field is required" />
    </div>
  ),
}

export const WithClearButton: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search...",
    showClearButton: true,
    value: "Sample text",
  },
}

export const PasswordField: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    type: "password",
    showPasswordToggle: true,
  },
}

export const AllFeatures: Story = {
  args: {
    label: "Advanced Input",
    placeholder: "Enter text...",
    helperText: "This input has all features enabled",
    showClearButton: true,
    variant: "outlined",
    size: "md",
  },
}
