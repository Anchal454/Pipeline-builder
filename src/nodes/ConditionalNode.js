import { useState, useEffect } from "react";
import { BaseNode } from "./baseNode";
import { useStore } from "../store";

export const ConditionNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [inputValue, setInputValue] = useState(data?.inputValue || "");
  const [condition, setCondition] = useState(data?.condition || "includes");
  const [compareValue, setCompareValue] = useState(data?.compareValue || "");
  const [result, setResult] = useState(null);

  useEffect(() => {
    let res = false;

    switch (condition) {
      case "includes":
        res = inputValue.includes(compareValue);
        break;
      case "equals":
        res = inputValue === compareValue;
        break;
      case "startsWith":
        res = inputValue.startsWith(compareValue);
        break;
      case "endsWith":
        res = inputValue.endsWith(compareValue);
        break;
      default:
        break;
    }

    setResult(res);

    // store sync 🔥
    updateNodeField(id, "inputValue", inputValue);
    updateNodeField(id, "condition", condition);
    updateNodeField(id, "compareValue", compareValue);
    updateNodeField(id, "result", res);
  }, [inputValue, condition, compareValue]);

  return (
    <BaseNode
          id={id}
          name="condition"
      title="Condition"
      inputs={["input"]}
      outputs={["true", "false"]}
    >
      <div className="space-y-2">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Input text"
          className="w-full bg-slate-800 border border-slate-700 p-1.5 rounded text-xs text-white"
        />

        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 p-1.5 rounded text-xs text-white"
        >
          <option value="includes">Includes</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
          <option value="endsWith">Ends With</option>
        </select>

        <input
          value={compareValue}
          onChange={(e) => setCompareValue(e.target.value)}
          placeholder="Compare value"
          className="w-full bg-slate-800 border border-slate-700 p-1.5 rounded text-xs text-white"
        />

        <div className="bg-slate-800 border border-slate-700 rounded p-2 text-xs">
          <span className="text-slate-400">Result:</span>
          <div
            className={`font-semibold ${
              result ? "text-green-400" : "text-red-400"
            }`}
          >
            {result === null ? "—" : result ? "TRUE ✅" : "FALSE ❌"}
          </div>
        </div>
      </div>
    </BaseNode>
  );
};
