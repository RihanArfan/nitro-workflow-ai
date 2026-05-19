import { DurableAgent } from "@workflow/ai/agent";
import { getWritable } from "workflow";
import type { UIMessageChunk, ModelMessage } from "ai";

export async function summarize(topic: string) {
  "use workflow";

  const writable = getWritable<UIMessageChunk>();

  const agent = new DurableAgent({
    model: "mistral/ministral-3b",
    instructions: "You are a helpful assistant that writes concise summaries on any topic. Keep responses under 200 words.",
  });

  await agent.stream({
    messages: [
      { role: "user", content: [{ type: "text", text: `Summarize: ${topic}` }] },
    ] satisfies ModelMessage[],
    writable,
  });
}
