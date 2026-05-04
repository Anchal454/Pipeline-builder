import { useState } from "react";
import { BaseNode } from "./baseNode";

export const APINode = () => {
  const [url, setUrl] = useState("");

  return (
    <BaseNode
      name="api"
      title="API"
      inputs={["request"]}
      outputs={["response"]}
    >
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter API URL"
        className="w-full bg-slate-800 p-1 rounded text-xs"
      />
    </BaseNode>
  );
};
