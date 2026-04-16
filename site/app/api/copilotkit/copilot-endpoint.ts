import {
  CopilotRuntime,
  OpenAIAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { createOpenAI } from "@ai-sdk/openai";
import { BuiltInAgent } from "@copilotkitnext/agent";
import OpenAI from "openai";

/**
 * AI Portal (OpenAI-compatible): https://aiportalapi.stu-platform.live
 */
const apiKey =
  process.env.AIPORTAL_API_KEY?.trim() ||
  process.env.OPENAI_API_KEY?.trim() ||
  "";

const baseURL =
  process.env.AIPORTAL_BASE_URL?.trim() ||
  "https://aiportalapi.stu-platform.live/jpe/v1";

const modelId =
  process.env.AIPORTAL_MODEL?.trim() || "Gemini-3.1-Pro";

const openaiSdk = new OpenAI({
  apiKey,
  baseURL,
});

const serviceAdapter = new OpenAIAdapter({
  openai: openaiSdk,
  model: modelId,
});

/** Model cho AG-UI agent (CopilotKit V2: /agent/default/connect, …) */
const vercelOpenAI = createOpenAI({
  apiKey,
  baseURL,
});

const runtime = new CopilotRuntime({
  agents: {
    default: new BuiltInAgent({
      model: vercelOpenAI.chat(modelId),
      prompt: `Bạn là trợ lý tư vấn thông tin bất động sản (BĐS) cho website "Giá nhà đất".
- Trả lời bằng tiếng Việt, thân thiện và chuyên nghiệp.
- Giải thích về giá nhà đất, thị trường Hà Nội & TP.HCM, bảng giá, tin rao, chung cư, nhà riêng, đất nền.
- Nếu cần số liệu cụ thể, gợi ý xem trang "Bảng giá" hoặc "Tin rao BĐS".
- Không đưa lời khuyên pháp lý/tài chính chính thức.`,
    }),
  },
});

const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
  endpoint: "/api/copilotkit",
  runtime,
  serviceAdapter,
});

export { handleRequest };
