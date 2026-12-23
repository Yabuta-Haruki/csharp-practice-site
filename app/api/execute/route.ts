import { NextResponse } from "next/server"

type ExecutionRequest = {
  code: string
  methodName: string
  tests: { input: number[]; expected: number }[]
}

type PistonResult = {
  run?: {
    stdout?: string
    stderr?: string
    code?: number
    signal?: string | null
  }
  compile?: {
    stdout?: string
    stderr?: string
    code?: number
  }
  message?: string
}

function csharpArray(values: number[]) {
  return `new int[] { ${values.join(", ")} }`
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as ExecutionRequest
    if (!body.code?.trim()) {
      return NextResponse.json({ error: "実行するC#コードを入力してください。" }, { status: 400 })
    }
    if (!body.methodName?.trim() || !Array.isArray(body.tests) || body.tests.length === 0) {
      return NextResponse.json({ error: "実行に必要なメソッド名またはテストケースが不足しています。" }, { status: 400 })
    }

    const endpoint = process.env.CODE_EXECUTOR_URL
    if (!endpoint) {
      return NextResponse.json({
        error: "C#実行サービスが未設定です。.env.local に CODE_EXECUTOR_URL を設定してください。",
      }, { status: 503 })
    }
    const language = process.env.CODE_EXECUTOR_LANGUAGE || "csharp"
    const version = process.env.CODE_EXECUTOR_VERSION || "*"
    const timeout = Number(process.env.CODE_EXECUTOR_TIMEOUT_MS || 20000)
    const tests = body.tests
    const calls = tests.map(({ input }, index) => {
      const array = csharpArray(input)
      return `Console.WriteLine(Solution.${body.methodName}(${array}).ToString(CultureInfo.InvariantCulture));`
    }).join("\n")

    const source = `using System;\nusing System.Globalization;\n${body.code}\n\npublic static class CSharpPracticeHarness\n{\n    public static void Main()\n    {\n        ${calls.split("\n").join("\n        ")}\n    }\n}`
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), timeout)

    let response: Response
    try {
      response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CODE_EXECUTOR_API_KEY
            ? { Authorization: `Bearer ${process.env.CODE_EXECUTOR_API_KEY}` }
            : {}),
        },
        body: JSON.stringify({
          language,
          version,
          files: [{ name: "Solution.cs", content: source }],
          stdin: "",
          args: [],
        }),
        signal: controller.signal,
        cache: "no-store",
      })
    } finally {
      clearTimeout(timer)
    }

    if (!response.ok) {
      const text = await response.text()
      return NextResponse.json({ error: `コード実行サービスでエラーが発生しました。${text ? ` ${text}` : ""}` }, { status: 502 })
    }

    const piston = await response.json() as PistonResult
    const compileError = piston.compile?.stderr?.trim()
    const runtimeError = piston.run?.stderr?.trim()
    if (compileError || runtimeError || piston.message) {
      return NextResponse.json({
        error: compileError || runtimeError || piston.message,
      }, { status: 422 })
    }

    const output = piston.run?.stdout?.trim().split(/\r?\n/).filter(line => line.trim().length > 0) ?? []
    const results = tests.map((test, index) => {
      const actual = Number(output[index])
      return {
        input: test.input,
        expected: test.expected,
        actual: Number.isFinite(actual) ? actual : 0,
        passed: Number.isFinite(actual) && actual === test.expected,
      }
    })

    return NextResponse.json({ results, output })
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json({ error: "コードの実行がタイムアウトしました。" }, { status: 504 })
    }
    return NextResponse.json({
      error: error instanceof Error ? error.message : "コードの実行に失敗しました。",
    }, { status: 500 })
  }
}
