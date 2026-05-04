import { BaseNode } from "./baseNode";

export const FilterNode = ({ id }) => {
  return (
    <BaseNode name="filter" title="Filter" inputs={["input"]} outputs={["filtered"]}>
      <div className="text-xs text-slate-400">
        Filters data based on condition
      </div>
    </BaseNode>
  );
};
