"use client";

import { Terminal, AlertCircle, Clock, Trash2 } from "lucide-react";

export type OutputState =
  | { status: "idle" }
  | { status: "running" }
  | { status: "success"; stdout: string; stderr: string; time: number }
  | { status: "error"; message: string };

interface OutputPanelProps {
  output: OutputState;
  onClear: () => void;
}

export default function OutputPanel({ output, onClear }: OutputPanelProps) {
  return (
    <div className="flex flex-col h-full bg-[#181825]">
      {/* Output header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#313244] shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#89b4fa]" />
          <span className="text-sm font-semibold text-[#cdd6f4]">Output</span>
          {output.status === "success" && (
            <span className="flex items-center gap-1 text-xs text-[#a6e3a1] ml-2">
              <Clock className="w-3 h-3" />
              {output.time.toFixed(2)}s
            </span>
          )}
        </div>
        <button
          onClick={onClear}
          title="Clear output"
          className="p-1 rounded text-[#6c7086] hover:text-[#cdd6f4] hover:bg-[#313244] transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Output body */}
      <div className="flex-1 overflow-auto p-4 font-mono text-sm">
        {output.status === "idle" && (
          <p className="text-[#585b70] select-none">
            Click <span className="text-[#89b4fa]">Run</span> to execute your code.
          </p>
        )}

        {output.status === "running" && (
          <div className="flex items-center gap-2 text-[#89dceb]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#89dceb] animate-pulse" />
            Running…
          </div>
        )}

        {output.status === "success" && (
          <div className="space-y-3">
            {output.stdout && (
              <pre className="text-[#cdd6f4] whitespace-pre-wrap break-all leading-relaxed">
                {output.stdout}
              </pre>
            )}
            {output.stderr && (
              <div>
                <div className="flex items-center gap-1.5 text-[#f38ba8] text-xs mb-1 font-sans">
                  <AlertCircle className="w-3.5 h-3.5" />
                  stderr
                </div>
                <pre className="text-[#f38ba8] whitespace-pre-wrap break-all leading-relaxed">
                  {output.stderr}
                </pre>
              </div>
            )}
            {!output.stdout && !output.stderr && (
              <p className="text-[#a6e3a1]">✓ Program exited successfully with no output.</p>
            )}
          </div>
        )}

        {output.status === "error" && (
          <div className="flex items-start gap-2 text-[#f38ba8]">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <pre className="whitespace-pre-wrap break-all">{output.message}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
