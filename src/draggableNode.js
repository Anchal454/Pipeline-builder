// draggableNode.js

import { getGragNodeColorClass } from "./utils";
import { NODE_COLORS } from "./utils/constant";

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };
  const colorClasses = getGragNodeColorClass(NODE_COLORS[type]);
  return (
    <div
      className={`
        cursor-grab active:cursor-grabbing
        px-4 py-2 rounded-lg text-sm font-medium
        border transition-all duration-200 shadow-sm
        ${colorClasses}
        ${type}
      `}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      <span style={{ color: "#fff" }}>{label}</span>
    </div>
  );
};
