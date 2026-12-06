// The angle: the "autonomous" agent that invoices you, then makes you do its job.
// It roasts the hype (autonomy, self-importance) rather than the usual chatbot jokes.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI agent billed me for five hours of autonomous work, then asked me to paste its own error message back into itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
