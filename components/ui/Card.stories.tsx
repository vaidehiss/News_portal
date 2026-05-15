import type { Meta, StoryObj } from "@storybook/react";
import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Breaking News: Major Event Unfolds",
    description: "Scientists have discovered a new breakthrough that could change everything we know about the universe.",
    date: "13 May 2026",
    tag: "Technology",
  },
};

export const WithImage: Story = {
  args: {
    title: "GraphQL Deep Dive with Strapi CMS",
    description: "GraphQL is a query language for APIs that gives clients the power to ask for exactly what they need.",
    date: "12 May 2026",
    tag: "Development",
    imageUrl: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=200&fit=crop",
  },
};

export const WithSource: Story = {
  args: {
    title: "Tech Giants Announce Strategic Partnership",
    description: "Two of the world's largest technology companies have announced a major strategic partnership.",
    date: "12 May 2026",
    source: "TechCrunch",
  },
};

export const LongTitle: Story = {
  args: {
    title: "This Is A Very Long Article Title That Should Be Truncated After A Few Lines Of Text To Test Overflow Behavior",
    description: "Short description here.",
    date: "11 May 2026",
    tag: "World",
  },
};

export const NoDescription: Story = {
  args: {
    title: "Quick Update: Markets Close Higher",
    date: "10 May 2026",
    tag: "Finance",
  },
};
