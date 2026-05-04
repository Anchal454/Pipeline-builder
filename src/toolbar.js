// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="px-6 py-3 border-b border-slate-800 bg-slate-900">
      <div className="flex gap-3">
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="filter" label="Filter" />
        <DraggableNode type="condition" label="Condition" />
        <DraggableNode type="logger" label="Logger" />
        <DraggableNode type="api" label="API" />
        <DraggableNode type="math" label="Math" />
      </div>
    </div>
  );
};
