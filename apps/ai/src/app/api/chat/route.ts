import { anthropic } from "@ai-sdk/anthropic";
import { streamText } from "ai";

export const runtime = "edge";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: anthropic("claude-sonnet-4-6"),
    messages,
    system: "당신은 친절하고 유능한 AI 어시스턴트입니다. 한국어로 답변해주세요.",
  });

  return result.toDataStreamResponse();
}
