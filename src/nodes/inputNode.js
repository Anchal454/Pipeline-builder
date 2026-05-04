import { useState } from "react";
import { BaseNode } from "./baseNode";

export const InputNode = ({ id }) => {
  const [name, setName] = useState("input");
  const [inputType, setInputType] = useState("Text");
  return (
    <BaseNode id={id} name="customInput" title="Input" outputs={["value"]}>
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
