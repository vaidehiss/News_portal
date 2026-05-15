import type { Meta, StoryObj } from "@storybook/react";
import Table from "./Table";

const meta: Meta<typeof Table> = {
  title: "UI/Table",
  component: Table,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof Table>;

const columns = [
  { key: "title", label: "Title", sortable: true },
  { key: "author", label: "Author", sortable: true },
  { key: "date", label: "Date", sortable: true },
  { key: "status", label: "Status" },
];

const data = [
  { title: "My First Article", author: "NewsPortal", date: "13 May 2026", status: "Published" },
  { title: "GraphQL Deep Dive", author: "Dev Team", date: "12 May 2026", status: "Published" },
  { title: "Next.js 16 Guide", author: "Tech Writer", date: "11 May 2026", status: "Draft" },
  { title: "Strapi CMS Setup", author: "NewsPortal", date: "10 May 2026", status: "Published" },
];

export const Default: Story = {
  args: { columns, data },
};

export const Empty: Story = {
  args: { columns, data: [] },
};

export const Clickable: Story = {
  args: {
    columns,
    data,
    onRowClick: (row) => alert(`Clicked: ${row.title}`),
  },
};
