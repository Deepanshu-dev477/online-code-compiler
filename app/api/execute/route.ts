import { NextRequest, NextResponse } from "next/server";

const WANDBOX_API = "https://wandbox.org/api/compile.json";

export async function POST(req: NextRequest) {
  try {
    const { compiler, code, stdin } = await req.json();

    const res = await fetch(WANDBOX_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        compiler,
        code,
        stdin: stdin ?? "",
        "compiler-option-raw": "",
        "runtime-option-raw": "",
        save: false,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: `Execution service error: ${text}` },
        { status: 502 }
      );
    }

    const data = await res.json();

    // Normalize Wandbox response
    return NextResponse.json({
      stdout: data.program_output ?? "",
      stderr: data.program_error ?? "",
      compilerError: data.compiler_error ?? "",
      compilerOutput: data.compiler_output ?? "",
      status: data.status ?? "0",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal server error" },
      { status: 500 }
    );
  }
}
