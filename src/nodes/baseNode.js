import { Handle, Position } from "reactflow";
import { NODE_COLORS } from "../utils/constant";
import { getNodeColorClass } from "../utils";

export const BaseNode = ({
  name,
  title,
  children,
  inputs = [],
  outputs = [],
}) => {
  const colorClasses = getNodeColorClass(NODE_COLORS[name]);
  console.log({ title, inputs, outputs, ode: name });

  return (
    <div
      className={`
        border rounded-xl p-3 w-56 shadow-lg transition
        ${colorClasses}
      `}
    >
      <div className="font-semibold mb-2">{title}</div>

      {inputs.map((id, i) => (
        <Handle
          key={id}
          type="target"
          position={Position.Left}
          id={id}
          style={{
            top: `${((i + 1) * 100) / (inputs.length + 1)}%`,
            transform: "translateY(-50%)",
          }}
        />
      ))}

      {outputs.map((id, i) => (
        <Handle
          key={id}
          type="source"
          position={Position.Right}
          id={id}
          style={{
            top: `${((i + 1) * 100) / (outputs.length + 1)}%`,
            transform: "translateY(-50%)",
          }}
        />
      ))}

      {children}
    </div>
  );
};
