import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div className="h-screen w-full bg-slate-950 text-white flex flex-col">
      <div className="border-b border-slate-800 px-6 py-3 flex justify-between items-center">
        <h1 className="text-lg font-semibold">⚡ Draw</h1>
        <SubmitButton />
      </div>

      <PipelineToolbar />
      <PipelineUI />
    </div>
  );
}

export default App;
