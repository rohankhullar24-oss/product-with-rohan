import type { ToolId } from "@/lib/course/content";
import TokenCost from "./TokenCost";
import PromptBuilder from "./PromptBuilder";
import ChunkPicker from "./ChunkPicker";
import AutonomyLadder from "./AutonomyLadder";
import EvalGrader from "./EvalGrader";
import PrdBuilder from "./PrdBuilder";

export default function WeekTool({ tool }: { tool: ToolId }) {
  switch (tool) {
    case "token-cost":
      return <TokenCost />;
    case "prompt-builder":
      return <PromptBuilder />;
    case "chunk-picker":
      return <ChunkPicker />;
    case "autonomy-ladder":
      return <AutonomyLadder />;
    case "eval-grader":
      return <EvalGrader />;
    case "prd-builder":
      return <PrdBuilder />;
  }
}
