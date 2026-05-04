// textNode.js
import { useState, useEffect } from "react";
import { BaseNode } from "./baseNode";
import { useStore } from "../store";

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [text, setText] = useState(data?.text || "{{input}}");
  const [vars, setVars] = useState([]);

  useEffect(() => {
    const matches = [...text.matchAll(/{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g)];

    const uniqueVars = [...new Set(matches.map((m) => m[1]))];

    setVars(uniqueVars);

    updateNodeField(id, "text", text);
    updateNodeField(id, "variables", uniqueVars);
  }, [text]);

  return (
    <BaseNode
      id={id}
      title="Text"
      name="text"
      variant="yellow"
      inputs={vars}
      outputs={["output"]}
    >
      <div className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text with {{variables}}"
          className="
            w-full bg-slate-800 border border-slate-700 
            p-2 rounded text-xs text-white
            focus:outline-none focus:ring-1 focus:ring-yellow-500
          "
          rows={Math.max(2, Math.ceil(text.length / 25))}
        />

        {vars.length > 0 && (
          <div className="text-[10px] text-slate-400">
            Variables: {vars.join(", ")}
          </div>
        )}
      </div>
    </BaseNode>
  );
};
