// outputNode.js
import { useState } from "react";
import { BaseNode } from "./baseNode";

export const OutputNode = ({ id }) => {
  const [name, setName] = useState("input");
  const [inputType, setInputType] = useState("Text");

  return (
    <BaseNode
      name="customOutput"
      title="Output"
      inputs={["output"]}
      variant="green"
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full px-2 py-1 bg-slate-800 border border-slate-700 rounded"
      />
      <select
        value={inputType}
        onChange={(e) => setInputType(e.target.value)}
        className="w-full mt-2 px-2 py-1 bg-slate-800 border border-slate-700 rounded"
      >
        <option>Text</option>
        <option>File</option>
      </select>
    </BaseNode>
  );
};
