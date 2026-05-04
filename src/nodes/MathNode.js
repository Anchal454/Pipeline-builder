import { useState, useEffect } from "react";
import { BaseNode } from "./baseNode";
import { useStore } from "../store";

export const MathNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [operation, setOperation] = useState(data?.operation || "add");

  useEffect(() => {
    updateNodeField(id, "operation", operation);
  }, [operation]);

  return (
    <BaseNode
      id={id}
      name={"math"}
      title="Math"
      inputs={["a", "b"]}
      outputs={["result"]}
    >
      <div className="space-y-2">
        <label className="text-xs text-slate-300">Operation</label>

        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          className="
            w-full bg-slate-800 border border-slate-700 
            p-1.5 rounded text-xs text-white
            focus:outline-none focus:ring-1 focus:ring-pink-500
          "
        >
          <option value="add">➕ Add</option>
          <option value="sub">➖ Subtract</option>
          <option value="mul">✖ Multiply</option>
          <option value="div">➗ Divide</option>
        </select>

        <div className="text-[10px] text-slate-400">
          Output = a{" "}
          {operation === "add"
            ? "+"
            : operation === "sub"
              ? "-"
              : operation === "mul"
                ? "*"
                : "/"}{" "}
          b
        </div>
      </div>
    </BaseNode>
  );
};
