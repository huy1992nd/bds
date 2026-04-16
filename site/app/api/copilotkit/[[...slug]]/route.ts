import type { NextRequest } from "next/server";
import { handleRequest } from "../copilot-endpoint";

/**
 * CopilotKit V2 gọi nhiều path con: /info, /agent/default/connect, /run, /stop/...
 * Cần [[...slug]] thay vì chỉ route.ts ở /api/copilotkit.
 */
export function GET(req: NextRequest) {
  return handleRequest(req);
}

export function POST(req: NextRequest) {
  return handleRequest(req);
}

export function OPTIONS(req: NextRequest) {
  return handleRequest(req);
}
