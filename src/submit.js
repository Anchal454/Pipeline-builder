import CustomToast from "./CustomToast";
import { useStore } from "./store";
import { ToastContainer, toast } from "react-toastify";

export const SubmitButton = () => {
  const { nodes, edges, resetPipeline } = useStore();

  const handleSubmit = async () => {
    const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nodes, edges }),
    });

    const data = await res.json();
    toast(CustomToast, {
      data: {
        title: "Pipeline Analysis",
        result: data,
      },
      ariaLabel: "Pipeline Analysis",
      autoClose: false,
      closeButton: false,
    });
  };

  const handleClear = () => {
    resetPipeline();
    toast.warning("Pipeline cleared!");
  };

  return (
    <div className=" text-center">
      <button
        onClick={handleClear}
        disabled={!nodes?.length}
        className={`
    px-6 py-2 rounded-lg font-medium transition mr-2
    border border-red-500 text-red-500
    ${nodes?.length ? "hover:bg-red-500 hover:text-white" : ""}
    disabled:border-slate-600 disabled:text-slate-500
    disabled:cursor-not-allowed disabled:opacity-60
  `}
      >
        Clear
      </button>

      <button
        onClick={handleSubmit}
        disabled={!nodes?.length}
        className={`
      px-6 py-2 rounded-lg font-medium transition-all duration-200 border
      ${
        nodes?.length
          ? "bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-md hover:shadow-lg border-indigo-700"
          : "bg-slate-600 text-slate-200 cursor-not-allowed opacity-60 "
      }
    `}
      >
        Submit Pipeline
      </button>

      <ToastContainer position="top-center" />
    </div>
  );
};
