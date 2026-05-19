import { start } from "workflow/api";
import { defineEventHandler, readBody } from "nitro/h3";
import { createUIMessageStreamResponse } from "ai";
import { summarize } from "../../workflows/summarize.ts";

export default defineEventHandler(async (event) => {
  const { topic } = await readBody<{ topic: string }>(event);

  const run = await start(summarize, [topic]);

  return createUIMessageStreamResponse({
    stream: run.readable,
    headers: {
      "x-workflow-run-id": run.runId,
    },
  });
});
