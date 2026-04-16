import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hỏi đáp BĐS",
  description:
    "Chat với trợ lý ảo về thông tin bất động sản, giá nhà đất Hà Nội và TP. Hồ Chí Minh.",
};

export default function ChatLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
