"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { Play, Loader2, Code2 } from "lucide-react";
import * as Tooltip from "@radix-ui/react-tooltip";
import LanguageSelector from "@/components/LanguageSelector";
import OutputPanel, { type OutputState } from "@/components/OutputPanel";
import { DEFAULT_LANGUAGE, type Language } from "@/lib/languages";

// Monaco must be loaded client-side only
const CodeEditor = dynamic(() => import("@/components/CodeEditor"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-[#1e1e2e] text-[#585b70] text-sm">
      Loading editor…
    </div>
  ),
});

export default function Home() {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);
  const [code, setCode] = useState(DEFAULT_LANGUAGE.defaultCode);
  const [output, setOutput] = useState<OutputState>({ status: "idle" });
  const [stdin, setStdin] = useState("");
  const [showStdin, setShowStdin] = useState(false);

  const handleLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
    setCode(lang.defaultCode);
    setOutput({ status: "idle" });
  }, []);

  const handleRun = useCallback(async () => {
    if (output.status === "running") return;
    setOutput({ status: "running" });

    try {
      const start = performance.now();
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          compiler: language.wandboxCompiler,
          code,
          stdin,
        }),
      });

      const elapsed = (performance.now() - start) / 1000;

      if (!res.ok) {
        const err = await res.json();
        setOutput({ status: "error", message: err.error ?? "Unknown error" });
        return;
      }

      const data = await res.json();

      // Show compiler errors (e.g. C++/Java compile failures)
      if (data.compilerError) {
        setOutput({
          status: "success",
          stdout: data.stdout ?? "",
          stderr: data.compilerError,
          time: elapsed,
        });
        return;
      }

      setOutput({
        status: "success",
        stdout: data.stdout ?? "",
        stderr: data.stderr ?? "",
        time: elapsed,
      });
    } catch {
      setOutput({ status: "error", message: "Failed to connect to execution service." });
    }
  }, [code, language, stdin, output.status]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
      }
    },
    [handleRun]
  );

  return (
    <Tooltip.Provider delayDuration={400}>
      <div className="flex flex-col h-screen bg-[#1e1e2e]" onKeyDown={handleKeyDown}>
        {/* Navbar */}
        <header className="flex items-center justify-between px-4 py-2.5 bg-[#181825] border-b border-[#313244] shrink-0">
          <div className="flex items-center gap-2.5">
            <Code2 className="w-5 h-5 text-[#89b4fa]" />
            <span className="text-base font-bold text-[#cdd6f4] tracking-tight">
              Online Compiler
            </span>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector selected={language} onSelect={handleLanguageChange} />

            {/* Stdin toggle */}
            <Tooltip.Root>
              <Tooltip.Trigger asChild>
                <button
                  onClick={() => setShowStdin((v) => !v)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    showStdin
                      ? "bg-[#313244] border-[#89b4fa] text-[#89b4fa]"
                      : "bg-[#313244] border-[#45475a] text-[#6c7086] hover:text-[#cdd6f4] hover:border-[#585b70]"
                  }`}
                >
                  stdin
                </button>
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Content
                  className="bg-[#313244] text-[#cdd6f4] text-xs px-2 py-1 rounded border border-[#45475a]"
                  sideOffset={6}
                >
                  Toggle standard input
                  <Tooltip.Arrow className="fill-[#313244]" />
                </Tooltip.Content>
              </Tooltip.Portal>
            </Tooltip.Root>

            {/* Run button */}
            <button
              onClick={handleRun}
              disabled={output.status === "running"}
              className="flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-semibold
                bg-[#89b4fa] text-[#1e1e2e]
                hover:bg-[#b4d0fe] active:scale-95
                disabled:opacity-60 disabled:cursor-not-allowed
                transition-all"
            >
              {output.status === "running" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              Run
            </button>
          </div>
        </header>

        {/* Main layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left: editor + stdin */}
          <div className="flex flex-col flex-1 min-w-0 border-r border-[#313244]">
            {/* Editor tab bar */}
            <div className="flex items-center gap-1 px-4 py-1.5 bg-[#181825] border-b border-[#313244] shrink-0">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-t bg-[#1e1e2e] border-t border-l border-r border-[#313244] text-xs text-[#cdd6f4] font-mono">
                <span className="w-2 h-2 rounded-full bg-[#89b4fa]" />
                main.{language.extension}
              </div>
            </div>

            {/* Monaco editor */}
            <div className="flex-1 overflow-hidden">
              <CodeEditor
                language={language.monacoLanguage}
                value={code}
                onChange={setCode}
              />
            </div>

            {/* Stdin panel */}
            {showStdin && (
              <div className="shrink-0 border-t border-[#313244] bg-[#181825]">
                <div className="flex items-center gap-2 px-4 py-2 border-b border-[#313244]">
                  <span className="text-xs font-semibold text-[#6c7086] uppercase tracking-wider">
                    Standard Input
                  </span>
                </div>
                <textarea
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  placeholder="Enter input for your program…"
                  spellCheck={false}
                  className="w-full h-24 bg-transparent text-[#cdd6f4] font-mono text-sm
                    px-4 py-3 resize-none focus:outline-none
                    placeholder:text-[#585b70]"
                />
              </div>
            )}
          </div>

          {/* Right: output */}
          <div className="w-[42%] min-w-[300px] flex flex-col">
            <OutputPanel output={output} onClear={() => setOutput({ status: "idle" })} />
          </div>
        </div>

        {/* Status bar */}
        <footer className="flex items-center justify-between px-4 py-1 bg-[#181825] border-t border-[#313244] text-[10px] text-[#6c7086] shrink-0">
          <span>{language.label}</span>
          <span>
            Press{" "}
            <kbd className="px-1 py-0.5 rounded bg-[#313244] text-[#cdd6f4] font-mono text-[10px]">
              Ctrl+Enter
            </kbd>{" "}
            to run
          </span>
        </footer>
      </div>
    </Tooltip.Provider>
  );
}
