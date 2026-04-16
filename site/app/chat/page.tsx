"use client";

import {
  CopilotKitProvider,
  CopilotChat,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

function ChatUI() {
  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-4xl flex-col rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
      <CopilotChat
        className="h-full w-full"
        labels={{
          welcomeMessageText:
            "Bạn muốn hỏi gì về thị trường bất động sản Hà Nội, TP.HCM hoặc cách xem bảng giá?",
        }}
      />
    </div>
  );
}

export default function ChatPage() {
  const runtimeUrl = "/api/copilotkit";

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Hỏi đáp Bất động sản
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Đặt câu hỏi về giá nhà đất, thị trường BĐS Hà Nội & TP. Hồ Chí Minh. Bot trả lời dựa trên thông tin tổng hợp.
        </p>
      </div>

      <CopilotKitProvider runtimeUrl={runtimeUrl} useSingleEndpoint>
        <ChatUI />
      </CopilotKitProvider>
    </div>
  );
}
