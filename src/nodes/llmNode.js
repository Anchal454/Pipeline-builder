// llmNode.js
import { BaseNode } from "./baseNode";

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      name="llm"
      title="LLM"
      inputs={["system", "prompt"]}
      outputs={["response"]}
    >
      <div className="text-xs text-gray-400">GPT Node</div>
    </BaseNode>
  );
};
