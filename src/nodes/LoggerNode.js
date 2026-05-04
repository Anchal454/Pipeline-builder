import { BaseNode } from "./baseNode";

export const LoggerNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      name={"logger"}
      title="Logger"
      inputs={["input"]}
      outputs={["output"]}
    >
      <div className="text-xs text-slate-400">Logs data to console</div>
    </BaseNode>
  );
};
