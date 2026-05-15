import type { Meta, StoryObj } from "@storybook/react";
import Input from "./Input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { label: "Search", placeholder: "Search articles..." },
};

export const WithError: Story = {
  args: { label: "Email Address", placeholder: "you@example.com", error: "Invalid email address", type: "email" },
};

export const WithHint: Story = {
  args: { label: "Username", placeholder: "Enter username", hint: "Must be at least 3 characters" },
};

export const Password: Story = {
  args: { label: "Password", placeholder: "Enter password", type: "password" },
};

export const Disabled: Story = {
  args: { label: "Read Only", value: "Cannot edit this", disabled: true },
};
