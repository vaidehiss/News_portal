import type { Meta, StoryObj } from "@storybook/react";
import SkeletonLoader from "./SkeletonLoader";

const meta: Meta<typeof SkeletonLoader> = {
  title: "UI/SkeletonLoader",
  component: SkeletonLoader,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
};
export default meta;
type Story = StoryObj<typeof SkeletonLoader>;

export const Single: Story = {};

export const Grid: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
      {Array.from({ length: 6 }).map((_, i) => <SkeletonLoader key={i} />)}
    </div>
  ),
};

export const ArticlePageSkeleton: Story = {
  render: () => (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ width: "120px", height: "20px", background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)", backgroundSize: "400px 100%", animation: "shimmer 1.5s infinite", borderRadius: "99px" }} />
      <div style={{ width: "80%", height: "48px", background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)", backgroundSize: "400px 100%", animation: "shimmer 1.5s infinite", borderRadius: "8px" }} />
      <div style={{ width: "60px", height: "3px", background: "#e2e2ee", borderRadius: "99px" }} />
      <SkeletonLoader />
      <SkeletonLoader />
      <style>{`@keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }`}</style>
    </div>
  ),
};
