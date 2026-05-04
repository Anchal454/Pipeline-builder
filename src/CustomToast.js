export default function CustomToast({ closeToast, data: { title, result } }) {
  return (
    <div className="flex flex-col w-full">
      <h3 className="text-zinc-800 text-sm font-semibold flex items-center gap-1">
        📈 {title}
      </h3>

      <div className="pl-5 mt-2">
        <div className="text-sm text-start">
          <p>
            Nodes: <b>{result.num_nodes}</b>
          </p>
          <p>
            Edges: <b>{result.num_edges}</b>
          </p>
          <p>
            DAG:{" "}
            <span className={result.is_dag ? "text-green-500" : "text-red-500"}>
              {result.is_dag ? "✅ Valid" : "❌ Invalid"}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={closeToast}
            className="transition-all border-none text-sm font-semibold bg-transparent border rounded-md py-2 text-indigo-600 active:scale-[.95] "
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
