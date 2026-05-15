import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Modal from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "UI/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: "40px" }}>
        <button onClick={() => setOpen(true)} style={{ padding: "12px 24px", background: "#e94560", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "600", fontSize: "14px" }}>
          Open Modal
        </button>
        <Modal isOpen={open} onClose={() => setOpen(false)} title="Article Preview">
          <p style={{ color: "#5a5a7a", lineHeight: "1.7", marginBottom: "20px" }}>
            This is a reusable modal component. Press <kbd style={{ background: "#f0f0f8", padding: "2px 6px", borderRadius: "4px", fontSize: "12px" }}>Esc</kbd> or click outside to close.
          </p>
          <button onClick={() => setOpen(false)} style={{ padding: "10px 20px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>
            Close
          </button>
        </Modal>
      </div>
    );
  },
};

export const WithForm: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: "40px" }}>
        <button onClick={() => setOpen(true)} style={{ padding: "12px 24px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "600", fontSize: "14px" }}>
          Open Form Modal
        </button>
        <Modal isOpen={open} onClose={() => setOpen(false)} title="Subscribe to Newsletter">
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <input placeholder="Your name" style={{ padding: "10px 14px", border: "1.5px solid #e2e2ee", borderRadius: "8px", fontSize: "14px", outline: "none" }} />
            <input placeholder="your@email.com" type="email" style={{ padding: "10px 14px", border: "1.5px solid #e2e2ee", borderRadius: "8px", fontSize: "14px", outline: "none" }} />
            <button style={{ padding: "12px", background: "#e94560", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "600", fontSize: "14px", cursor: "pointer" }}>Subscribe</button>
          </div>
        </Modal>
      </div>
    );
  },
};
