import codingData from "./coding.json"
import fillInTheBlankData from "./fill-in-the-blank.json"
import flashcardData from "./flashcards.json"
import flashcardKeywordData from "./flashcards-keywords.json"
import flashcardSupplement0105Data from "./flashcards-supplement-01-05.json"
import flashcardSupplement0610Data from "./flashcards-supplement-06-10.json"
import flashcardSupplement1115Data from "./flashcards-supplement-11-15.json"
import flashcardSupplement1620Data from "./flashcards-supplement-16-20.json"
import glossaryData from "./glossary.json"
import modesData from "./modes.json"
import multipleChoiceData from "./multiple-choice.json"

export type Mode = {
  id: string
  n: string
  name: string
  en: string
  label: string
  practiceLabel: string
  title: string
  desc: string
  intro: string
  icon: string
  study: string
}

export type Glossary = {
  id: string
  term: string
  japanese: string
  category: string
  definition: string
  details: string
  example: string
}

type ProblemBase = {
  id: string
  modeId: string
  chapter?: string
  level?: "basic" | "advanced"
  index: number
  total: number
  topic: string
  question: string
  prompt: string
  tip: string
  hint: string
}

export type FlashcardProblem = ProblemBase & {
  kind: "flashcard"
  chapter: string
  deckLabel: string
  frontTerm: string
  frontPrompt: string
  frontHint: string
  backTitle: string
  backDescription: string
  backExample: string
  explanation: string
}

export type MultipleChoiceProblem = ProblemBase & {
  kind: "multiple-choice"
  options: { id: string; text: string }[]
  correctOptionId: string
  feedback: string
}

export type FillInTheBlankProblem = ProblemBase & {
  kind: "fill-in-the-blank"
  level: "basic" | "advanced"
  codeTemplate: string
  choices: string[]
  correctAnswer: string
  feedback: string
}

export type CodingProblem = ProblemBase & {
  kind: "coding"
  level: "basic" | "advanced"
  chapter: string
  language: string
  runtime: string
  methodName: string
  constraints: string[]
  example: {
    input: number[]
    output: number
    explanation: string
  }
  starterCode: string
  samples: {
    name: string
    code: string
    behavior: "starter" | "even" | "odd"
  }[]
  testCases: {
    input: number[]
    expected: number
  }[]
}

export type Problem =
  | FlashcardProblem
  | MultipleChoiceProblem
  | FillInTheBlankProblem
  | CodingProblem

type FlashcardContent = Omit<FlashcardProblem, "kind">
type FlashcardSupplementCard = Omit<
  FlashcardContent,
  "modeId" | "chapter" | "index" | "total" | "deckLabel"
>
type FlashcardSupplementSection = {
  chapter: string
  deckLabel: string
  cards: FlashcardSupplementCard[]
}
type KeywordFlashcardEntry = {
  id: string
  term: string
  meaning: string
  function: string
  details: string
  example: string
}
type KeywordFlashcardSection = {
  chapter: string
  deckLabel: string
  cards: KeywordFlashcardEntry[]
}
type MultipleChoiceContent = Omit<MultipleChoiceProblem, "kind">
type FillInTheBlankContent = Omit<FillInTheBlankProblem, "kind">
type CodingContent = Omit<CodingProblem, "kind">

export const modes: Mode[] = modesData
export const glossary: Glossary[] = glossaryData

const keywordFlashcardSections: KeywordFlashcardSection[] = flashcardKeywordData
const keywordChapters = new Set(
  keywordFlashcardSections.map((section) => section.chapter),
)
const keywordFlashcards: FlashcardContent[] = keywordFlashcardSections.flatMap(
  (section) =>
    section.cards.map((card) => {
      const topic = section.chapter.replace(/^\d+\s+/, "")
      const prompt = `${card.term} は何を表し、どのような機能を持ちますか？`
      const hint = `${topic}での意味と使い方を思い出しましょう。`
      return {
        id: card.id,
        modeId: "cards",
        index: 0,
        total: 0,
        chapter: section.chapter,
        deckLabel: section.deckLabel,
        topic,
        question: `${card.term} の意味と機能`,
        prompt,
        tip: "キーワードの文脈に注目",
        hint,
        frontTerm: card.term,
        frontPrompt: prompt,
        frontHint: "この語が使われる構文や宣言を思い出してから裏返す",
        backTitle: card.meaning,
        backDescription: card.function,
        backExample: card.example,
        explanation: `${card.details}\n\nサンプルコード:\n${card.example}`,
      }
    }),
)

const flashcardSupplementSections: FlashcardSupplementSection[] = [
  ...flashcardSupplement0105Data,
  ...flashcardSupplement0610Data,
  ...flashcardSupplement1115Data,
  ...flashcardSupplement1620Data,
]

const flashcards = normalizeFlashcards([
  ...keywordFlashcards,
  ...flashcardData,
  ...flashcardSupplementSections.flatMap((section) =>
    section.cards.map((card) => ({
      ...card,
      modeId: "cards",
      chapter: section.chapter,
      deckLabel: section.deckLabel,
      index: 0,
      total: 0,
    })),
  ),
])

function normalizeFlashcards(cards: FlashcardContent[]): FlashcardContent[] {
  const chapters = new Map<string, FlashcardContent[]>()
  const ids = new Set<string>()

  for (const card of cards) {
    if (ids.has(card.id)) throw new Error(`Duplicate flashcard id: ${card.id}`)
    ids.add(card.id)
    const chapterCards = chapters.get(card.chapter)
    if (chapterCards) chapterCards.push(card)
    else chapters.set(card.chapter, [card])
  }

  return [...chapters.entries()].flatMap(([chapter, chapterCards]) => {
    if (chapterCards.length < 20 && !keywordChapters.has(chapter)) {
      throw new Error(`Chapter "${chapter}" needs at least 20 flashcards`)
    }
    return chapterCards.map((card, index) => ({
      ...card,
      index,
      total: chapterCards.length,
    }))
  })
}

const multipleChoiceQuestions: MultipleChoiceContent[] = multipleChoiceData
const fillInTheBlankQuestions: FillInTheBlankContent[] = fillInTheBlankData.map((problem) => ({
  ...problem,
  level: parseFillLevel(problem.level),
}))
const codingQuestions: CodingContent[] = codingData.map((problem) => ({
  ...problem,
  level: parseCodingLevel(problem.level),
  samples: problem.samples.map((sample) => ({
    ...sample,
    behavior: parseCodingBehavior(sample.behavior),
  })),
}))

function generateFlashcardQuestions(cards: FlashcardContent[]): MultipleChoiceContent[] {
  const chapters = new Map<string, FlashcardContent[]>()
  for (const card of cards) {
    const chapterCards = chapters.get(card.chapter)
    if (chapterCards) chapterCards.push(card)
    else chapters.set(card.chapter, [card])
  }

  return [...chapters.entries()].flatMap(([chapter, chapterCards]) => {
    const answers = [...new Set(chapterCards.map((card) => card.backTitle))]
    if (answers.length < 4) {
      throw new Error(`Chapter "${chapter}" needs at least four distinct flashcard answers`)
    }

    return chapterCards.map((card, index) => {
      let hash = 2166136261
      for (const character of card.id) {
        hash = Math.imul(hash ^ character.charCodeAt(0), 16777619)
      }
      const correctIndex = (hash >>> 0) % 4
      const distractors: string[] = []
      const firstDistractor = ((hash >>> 2) >>> 0) % answers.length
      for (let offset = 0; distractors.length < 3; offset += 1) {
        const answer = answers[(firstDistractor + offset) % answers.length]
        if (answer !== card.backTitle) distractors.push(answer)
      }
      const optionTexts = [...distractors]
      optionTexts.splice(correctIndex, 0, card.backTitle)

      return {
        id: `quiz-${card.id}`,
        modeId: "quiz",
        chapter,
        index,
        total: chapterCards.length,
        topic: card.topic,
        question: card.question,
        prompt: card.frontPrompt,
        tip: card.tip,
        hint: card.hint,
        options: optionTexts.map((text, optionIndex) => ({
          id: String.fromCharCode(65 + optionIndex),
          text,
        })),
        correctOptionId: String.fromCharCode(65 + correctIndex),
        feedback: `${card.backTitle}\n${card.backDescription}\n\n${card.explanation}`,
      }
    })
  })
}

function normalizeMultipleChoice(questions: MultipleChoiceContent[]): MultipleChoiceContent[] {
  const chapters = new Map<string, MultipleChoiceContent[]>()
  const ids = new Set<string>()
  for (const question of questions) {
    if (ids.has(question.id)) throw new Error(`Duplicate multiple-choice id: ${question.id}`)
    ids.add(question.id)
    if (
      question.options.length !== 4 ||
      new Set(question.options.map((option) => option.text)).size !== 4 ||
      !question.options.some((option) => option.id === question.correctOptionId)
    ) {
      throw new Error(`Invalid multiple-choice options: ${question.id}`)
    }
    const chapter = question.chapter ?? ""
    const chapterQuestions = chapters.get(chapter)
    if (chapterQuestions) chapterQuestions.push(question)
    else chapters.set(chapter, [question])
  }

  return [...chapters.values()].flatMap((chapterQuestions) =>
    chapterQuestions.map((question, index) => ({
      ...question,
      index,
      total: chapterQuestions.length,
    })),
  )
}

function generateBasicFillInTheBlankQuestions(cards: FlashcardContent[]): FillInTheBlankContent[] {
  const chapters = new Map<string, FlashcardContent[]>()
  for (const card of cards) {
    const chapterCards = chapters.get(card.chapter)
    if (chapterCards) chapterCards.push(card)
    else chapters.set(card.chapter, [card])
  }

  return [...chapters.values()].flatMap((chapterCards) =>
    chapterCards.map((card) => {
      if (!keywordChapters.has(card.chapter)) {
        const basic = createTanakaBasicTemplate(card)
        return {
          id: `syntax-basic-${card.id}`,
          modeId: "syntax",
          chapter: card.chapter,
          level: "basic" as const,
          index: 0,
          total: 0,
          topic: card.topic,
          question: basic.question,
          prompt: basic.prompt,
          tip: card.tip,
          hint: card.hint,
          codeTemplate: basic.codeTemplate,
          choices: basic.choices,
          correctAnswer: basic.correctAnswer,
          feedback: `${card.backTitle}\n${card.backDescription}\n\n${card.explanation}`,
        }
      }
      const source = card.backExample || card.frontPrompt
      const target = card.frontTerm
      const hasJapanese = /[ぁ-んァ-ヶ一-龯]/u.test(source)
      const isCleanCode = !hasJapanese && source.includes(target)
      let codeTemplate = isCleanCode
        ? source.replace(target, "{{blank}}")
        : ""
      if (!codeTemplate) {
        if (target === "foreach" || target === "for" || target === "while") {
          codeTemplate = `${target === "foreach" ? "{{blank}} (var item in items)" : `{{blank}} (int i = 0; i < 10; i++)`} { }`
        } else if (target === "if" || target === "switch" || target === "try" || target === "catch" || target === "finally") {
          codeTemplate = target === "if" ? "{{blank}} (condition) { }" : target === "switch" ? "{{blank}} (value) { }" : target === "try" ? "{{blank}} { }" : target === "catch" ? "{{blank}} (Exception ex) { }" : "{{blank}} { }"
        } else if (target === "class" || target === "struct" || target === "interface" || target === "enum" || target === "record") {
          codeTemplate = `{{blank}} Person { }`
        } else if (target === "public" || target === "private" || target === "protected" || target === "internal" || target === "static" || target === "readonly" || target === "abstract" || target === "sealed" || target === "virtual" || target === "override") {
          codeTemplate = `{{blank}} class Person { }`
        } else if (target === "in" || target === "out" || target === "ref") {
          codeTemplate = `void Use({{blank}} int value) { }`
        } else if (target === "await" || target === "async") {
          codeTemplate = `{{blank}} Task LoadAsync() { return Task.CompletedTask; }`
        } else if (target === "where") {
          codeTemplate = `void Reset<T>() {{blank}} T : class { }`
        } else if (target === "break" || target === "continue" || target === "return") {
          codeTemplate = target === "return" ? "{{blank}} value;" : "{{blank}};"
        } else if (target === "var" || target === "dynamic") {
          codeTemplate = `{{blank}} value = 1;`
        } else if (target === "bool" || target === "byte" || target === "sbyte" || target === "short" || target === "ushort" || target === "int" || target === "uint" || target === "long" || target === "ulong" || target === "nint" || target === "nuint" || target === "float" || target === "double" || target === "decimal" || target === "char" || target === "string" || target === "object" || target === "void") {
          codeTemplate = `{{blank}} value;`
        } else {
          codeTemplate = `{{blank}}`
        }
      }
      const candidates = [...new Set([
        ...chapterCards.map((item) => item.frontTerm),
        "var",
        "if",
        "foreach",
        "class",
        "public",
        "return",
        "where",
        "await",
      ])].filter((choice) => choice !== target && choice.length > 0)
      const choices = [target]
      let hash = 2166136261
      for (const character of card.id) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619)
      const start = (hash >>> 0) % candidates.length
      for (let offset = 0; choices.length < 4 && offset < candidates.length; offset += 1) {
        const choice = candidates[(start + offset) % candidates.length]
        if (!choices.includes(choice)) choices.push(choice)
      }
      for (const fallback of ["var", "break", "return"]) {
        if (choices.length >= 4) break
        if (!choices.includes(fallback)) choices.push(fallback)
      }

      return {
        id: `syntax-basic-${card.id}`,
        modeId: "syntax",
        chapter: card.chapter,
        level: "basic" as const,
        index: 0,
        total: 0,
        topic: card.topic,
        question: `${card.frontTerm} を穴埋め`,
        prompt: "コード例の空欄に入る言語要素を選んでください。",
        tip: card.tip,
        hint: card.hint,
        codeTemplate,
        choices,
        correctAnswer: target,
        feedback: `${card.backTitle}\n${card.backDescription}\n\n${card.explanation}`,
      }
    }),
  )
}

function createTanakaBasicTemplate(card: FlashcardContent): {
  question: string
  prompt: string
  codeTemplate: string
  choices: string[]
  correctAnswer: string
} {
  const chapter = card.chapter
  if (chapter.includes("第1章 C#の概要")) {
    return {
      question: "実行環境とランタイムを使う",
      prompt: "C#コードを.NETランタイム上で実行するための空欄を埋めます。",
      codeTemplate:
        "class Program\n{\n    static void Main()\n    {\n        Console.WriteLine(\"Start\");\n        var version = Environment.Version;\n        Console.WriteLine($\"Runtime: {version}\");\n        {{blank}} line;\n    }\n}",
      choices: ["var", "string", "int", "Console.Write"],
      correctAnswer: "var",
    }
  }
  if (chapter.includes("基礎・データ型")) {
    return {
      question: "値型と型推論を使い分ける",
      prompt: "右辺から型を推論し、計算結果を表示する文を完成します。",
      codeTemplate:
        "int count = 3;\nvar rate = 1.5;\n\n{{blank}} total = count * rate;\n\nConsole.WriteLine($\"Count: {count}\");\nConsole.WriteLine($\"Total: {total}\");",
      choices: ["double", "int", "var", "decimal"],
      correctAnswer: "var",
    }
  }
  if (chapter.includes("配列・演算子")) {
    return {
      question: "配列と繰り返し処理を組み合わせる",
      prompt: "配列の各要素を順に読み出す構文を完成します。",
      codeTemplate:
        "int[] scores = { 62, 78, 91 };\nint total = 0;\n\n{{blank}} (int score in scores)\n{\n    if (score >= 60)\n        total += score;\n}\n\nConsole.WriteLine($\"Passed total: {total}\");",
      choices: ["foreach", "for", "while", "switch"],
      correctAnswer: "foreach",
    }
  }
  if (chapter.includes("4.1 条件分岐")) {
    return {
      question: "複数条件で合否を判定する",
      prompt: "点数に応じた評価を選ぶ分岐を完成します。",
      codeTemplate:
        "int score = 72;\nstring grade;\n\n{{blank}} (score >= 80)\n    grade = \"A\";\nelse if (score >= 60)\n    grade = \"B\";\nelse\n    grade = \"C\";\n\nConsole.WriteLine($\"Score: {score}, Grade: {grade}\");",
      choices: ["if", "switch", "while", "for"],
      correctAnswer: "if",
    }
  }
  if (chapter.includes("繰り返し処理")) {
    return {
      question: "反復処理と条件判定を組み合わせる",
      prompt: "偶数だけを合計するループ処理を完成します。",
      codeTemplate:
        "int sum = 0;\nint[] values = { 1, 2, 3, 4, 5, 6 };\n\nforeach (int value in values)\n{\n    if (value % 2 == 0)\n    {\n        {{blank}} += value;\n    }\n}\n\nConsole.WriteLine($\"Even sum: {sum}\");",
      choices: ["sum", "value", "count", "total"],
      correctAnswer: "sum",
    }
  }
  if (chapter.includes("5.1〜5.3") || chapter.includes("文字列・日時")) {
    return {
      question: "文字列を検証して置換する",
      prompt: "入力文字列を整えた後、置換処理を行います。",
      codeTemplate:
        "string text = \"old value\";\n\nif (!string.IsNullOrWhiteSpace(text))\n{\n    string updated = text.{{blank}}(\"old\", \"new\").Trim();\n    Console.WriteLine(updated);\n}",
      choices: ["Replace", "Substring", "Split", "Contains"],
      correctAnswer: "Replace",
    }
  }
  if (chapter.includes("ファイル・数学演算")) {
    return {
      question: "ファイルを安全に読み込む",
      prompt: "存在確認と例外処理を使ってファイルを読み込みます。",
      codeTemplate:
        "string path = \"notes.txt\";\n\ntry\n{\n    if (!File.Exists(path))\n        throw new FileNotFoundException(path);\n\n    string text = File.{{blank}}(path);\n    Console.WriteLine(text);\n}\ncatch (Exception ex)\n{\n    Console.WriteLine(ex.Message);\n}",
      choices: ["ReadAllText", "WriteAllText", "Exists", "ReadAllLines"],
      correctAnswer: "ReadAllText",
    }
  }
  if (chapter.includes("第6章 コレクション")) {
    return {
      question: "コレクションへ要素を追加する",
      prompt: "ソートと検索を行うリスト処理を完成します。",
      codeTemplate:
        "var values = new List<int> { 20, 10 };\nvalues.{{blank}}(30);\nvalues.Sort();\n\nint found = values.Find(value => value >= 20);\nConsole.WriteLine($\"Found: {found}, Count: {values.Count}\");",
      choices: ["Add", "Remove", "Clear", "Contains"],
      correctAnswer: "Add",
    }
  }
  if (chapter.includes("7.1〜7.3") || chapter.includes("クラス・メソッド")) {
    return {
      question: "メソッドから計算結果を返す",
      prompt: "引数を検証し、合計を呼び出し元へ返します。",
      codeTemplate:
        "int Add(int x, int y)\n{\n    if (x < 0 || y < 0)\n        throw new ArgumentOutOfRangeException();\n\n    {{blank}} x + y;\n}\n\nint result = Add(3, 4);\nConsole.WriteLine($\"Result: {result}\");",
      choices: ["return", "break", "continue", "throw"],
      correctAnswer: "return",
    }
  }
  if (chapter.includes("コンストラクター")) {
    return {
      question: "コンストラクターで検証する",
      prompt: "オブジェクト生成時に引数を検証し、フィールドへ設定します。",
      codeTemplate:
        "var person = {{blank}} Person(\"Mina\", 20);\n\nclass Person\n{\n    public string Name { get; }\n    public int Age { get; }\n\n    public Person(string name, int age)\n    {\n        if (age < 0)\n            throw new ArgumentOutOfRangeException();\n\n        Name = name;\n        Age = age;\n    }\n}",
      choices: ["new", "class", "this", "base"],
      correctAnswer: "new",
    }
  }
  if (chapter.includes("カプセル化")) {
    return {
      question: "プロパティで値を検証する",
      prompt: "自動プロパティではなく、検証付きプロパティへします。",
      codeTemplate:
        "class Person\n{\n    private string name = \"\";\n\n    public string Name\n    {\n        get { return name; }\n        {{blank}}\n        {\n            if (string.IsNullOrWhiteSpace(value))\n                throw new ArgumentException(\"Name is required\");\n            name = value.Trim();\n        }\n    }\n}",
      choices: ["set", "get", "init", "value"],
      correctAnswer: "set",
    }
  }
  if (chapter.includes("ポリモーフィズム")) {
    return {
      question: "派生クラスで処理を再実装する",
      prompt: "基底クラスのメンバーを派生クラス固有の実装へ置き換えます。",
      codeTemplate:
        "abstract class Animal\n{\n    public abstract string Speak();\n}\n\nclass Dog : Animal\n{\n    public {{blank}} string Speak() => \"Dog\";\n}\n\nAnimal animal = new Dog();\nConsole.WriteLine(animal.Speak());",
      choices: ["override", "virtual", "abstract", "sealed"],
      correctAnswer: "override",
    }
  }
  if (chapter.includes("名前空間・例外処理")) {
    return {
      question: "複数の例外を処理する",
      prompt: "文字列変換と範囲検証の例外を順に処理します。",
      codeTemplate:
        "string input = \"abc\";\n\ntry\n{\n    int number = int.Parse(input);\n    if (number < 0)\n        throw new ArgumentOutOfRangeException();\n}\n{{blank}} (FormatException ex)\n{\n    Console.WriteLine($\"Invalid format: {ex.Message}\");\n}\ncatch (ArgumentOutOfRangeException ex)\n{\n    Console.WriteLine($\"Out of range: {ex.Message}\");\n}",
      choices: ["catch", "throw", "finally", "except"],
      correctAnswer: "catch",
    }
  }
  if (chapter.includes("構造体・ジェネリック")) {
    return {
      question: "ジェネリック型を比較可能に制約する",
      prompt: "型引数を比較可能な型に制約し、範囲判定を行います。",
      codeTemplate:
        "class Range<T> {{blank}} T : IComparable<T>\n{\n    public T Minimum { get; }\n    public T Maximum { get; }\n\n    public bool Contains(T value) =>\n        value.CompareTo(Minimum) >= 0 && value.CompareTo(Maximum) <= 0;\n}",
      choices: ["where", "new", "in", "out"],
      correctAnswer: "where",
    }
  }
  if (chapter.includes("10.1 ラムダ式")) {
    return {
      question: "ラムダ式でフィルターする",
      prompt: "ラムダ式を使って正の偶数だけを抽出します。",
      codeTemplate:
        "Func<int, bool> isEven = n {{blank}} n % 2 == 0;\nint[] values = { -2, 1, 2, 3, 4 };\n\nvar result = values\n    .Where(value => value > 0)\n    .Where(isEven)\n    .ToList();\n\nConsole.WriteLine(string.Join(\", \", result));",
      choices: ["=>", "==", "->", "return"],
      correctAnswer: "=>",
    }
  }
  if (chapter.includes("10.2 LINQ")) {
    return {
      question: "LINQで合格者を集計する",
      prompt: "フィルター、変換、並べ替えを組み合わせます。",
      codeTemplate:
        "int[] scores = { 45, 62, 78, 54, 91 };\n\nvar passed = scores\n    .{{blank}}(score => score >= 60)\n    .Select(score => new { Score = score, Grade = score >= 80 ? \"A\" : \"B\" })\n    .OrderBy(result => result.Score)\n    .ToList();\n\nConsole.WriteLine($\"Passed: {passed.Count}\");",
      choices: ["Where", "Select", "OrderBy", "Sum"],
      correctAnswer: "Where",
    }
  }
  if (chapter.includes("第11章")) {
    return {
      question: "非同期処理の完了を待つ",
      prompt: "HTTP処理と例外処理を含む非同期メソッドを完成します。",
      codeTemplate:
        "async Task DownloadAsync(string url)\n{\n    using var client = new HttpClient();\n\n    try\n    {\n        string text = {{blank}} client.GetStringAsync(url);\n        Console.WriteLine($\"Characters: {text.Length}\");\n    }\n    catch (HttpRequestException ex)\n    {\n        Console.WriteLine($\"Download failed: {ex.Message}\");\n    }\n}",
      choices: ["await", "async", "task", "yield"],
      correctAnswer: "await",
    }
  }
  if (chapter.includes("総合演習")) {
    return {
      question: "複数機能を組み合わせて集計する",
      prompt: "フィルター・変換・例外処理を使ってデータを集計します。",
      codeTemplate:
        "int[] values = { 10, -2, 25, 4, 30 };\n\ntry\n{\n    var valid = values\n        .Where(value => value >= 0)\n        .Select(value => value * 2)\n        .ToList();\n\n    if (valid.Count == 0)\n        throw new InvalidOperationException(\"No valid values\");\n\n    Console.WriteLine($\"Count: {valid.Count}\");\n    Console.WriteLine($\"Sum: {valid.Sum()}\");\n}\ncatch (Exception ex)\n{\n    Console.WriteLine(ex.Message);\n}",
      choices: ["var", "return", "break", "throw"],
      correctAnswer: "var",
    }
  }
  return {
    question: `${card.frontTerm} を確認する`,
    prompt: "章の内容に関連する処理を完成します。",
    codeTemplate:
      `class Exercise\n{\n    static void Main()\n    {\n        var value = \"C# practice\";\n        if (!string.IsNullOrWhiteSpace(value))\n        {\n            Console.WriteLine(value);\n        }\n    }\n}\n\n{{blank}}`,
    choices: ["//", "return", "break", "continue"],
    correctAnswer: "//",
  }
}

function generateAdvancedFillInTheBlankQuestions(cards: FlashcardContent[]): FillInTheBlankContent[] {
  const chapters = new Map<string, FlashcardContent[]>()
  for (const card of cards) {
    if (keywordChapters.has(card.chapter)) continue
    const chapterCards = chapters.get(card.chapter)
    if (chapterCards) chapterCards.push(card)
    else chapters.set(card.chapter, [card])
  }

  return [...chapters.values()].flatMap((chapterCards) =>
    chapterCards.map((card, index) => {
      const basic = createTanakaBasicTemplate(card)
      return {
        id: `syntax-advanced-${card.id}`,
        modeId: "syntax",
        chapter: card.chapter,
        level: "advanced" as const,
        index,
        total: chapterCards.length,
        topic: card.topic,
        question: `応用：${basic.question}`,
        prompt: `さらに難易度を上げて、${basic.prompt}`,
        tip: `応用：${card.tip}`,
        hint: `複数の処理と型の関係を確認し、空欄を埋めてください。${card.hint}`,
        codeTemplate: `${basic.codeTemplate}\n\n// Complete the verification step\nConsole.WriteLine("Validation complete");`,
        choices: [...basic.choices],
        correctAnswer: basic.correctAnswer,
        feedback: `応用解説：${card.backTitle}\n${card.backDescription}\n\n${card.explanation}`,
      }
    }),
  )
}

function normalizeFillInTheBlank(questions: FillInTheBlankContent[]): FillInTheBlankContent[] {
  const chapters = new Map<string, FillInTheBlankContent[]>()
  const ids = new Set<string>()
  for (const question of questions) {
    if (ids.has(question.id)) throw new Error(`Duplicate fill-in-the-blank id: ${question.id}`)
    ids.add(question.id)
    if (!question.level) throw new Error(`Fill-in-the-blank level is missing: ${question.id}`)
    if (!question.choices.includes(question.correctAnswer)) {
      throw new Error(`Fill-in-the-blank answer is missing from choices: ${question.id}`)
    }
    const chapter = question.chapter ?? ""
    const chapterQuestions = chapters.get(chapter)
    if (chapterQuestions) chapterQuestions.push(question)
    else chapters.set(chapter, [question])
  }

  return [...chapters.values()].flatMap((chapterQuestions) => {
    const basic = chapterQuestions.filter((question) => question.level === "basic")
    const advanced = chapterQuestions.filter((question) => question.level === "advanced")
    const ordered = [...basic, ...advanced]
    return ordered.map((question, index) => ({
      ...question,
      codeTemplate: expandFillTemplate(question),
      index,
      total: ordered.length,
    }))
  })
}

function expandFillTemplate(question: FillInTheBlankContent): string {
  const template = question.codeTemplate
  if (template.includes("\n") && template.split("\n").length >= 3) return template
  if (template.startsWith("dotnet ")) {
    return `// Terminal\n${template}\ndotnet run`
  }
  if (template.includes("MyApp.Models")) {
    return `{{blank}} MyApp.Models\n{\n    public class Person { }\n}`
  }
  if (template.includes(" Person { }")) {
    return `{{blank}} Person\n{\n    public string Name { get; set; } = "";\n}`
  }
  if (template.startsWith("public string ") || template.startsWith("public override ") || template.startsWith("private ") || template.startsWith("protected ")) {
    return `class Person\n{\n    ${template}\n}`
  }
  if (template.startsWith("void ") || template.startsWith("class ") || template.startsWith("namespace ")) {
    if (template.startsWith("namespace ")) {
      return `{{blank}} MyApp.Models\n{\n    public class Person { }\n}`
    }
    return `class Program\n{\n    ${template}\n}`
  }
  if (template === "{{blank}}") return `class Program\n{\n    static void Main()\n    {\n        {{blank}}\n    }\n}`
  const indentedTemplate = template
    .split("\n")
    .map((line) => `        ${line}`)
    .join("\n")
  return `class Program\n{\n    static void Main()\n    {\n${indentedTemplate}\n    }\n}`
}

function parseFillLevel(value: string): FillInTheBlankProblem["level"] {
  if (value === "basic" || value === "advanced") return value
  throw new Error(`Unknown fill-in-the-blank level: ${value}`)
}

function parseCodingBehavior(value: string): CodingProblem["samples"][number]["behavior"] {
  if (value === "starter" || value === "even" || value === "odd") return value
  throw new Error(`Unknown coding sample behavior: ${value}`)
}

function parseCodingLevel(value: string): CodingProblem["level"] {
  if (value === "basic" || value === "advanced") return value
  throw new Error(`Unknown coding level: ${value}`)
}

function normalizeCoding(questions: CodingContent[]): CodingContent[] {
  const chapters = new Map<string, CodingContent[]>()
  const ids = new Set<string>()
  for (const question of questions) {
    if (ids.has(question.id)) throw new Error(`Duplicate coding id: ${question.id}`)
    ids.add(question.id)
    const chapterQuestions = chapters.get(question.chapter)
    if (chapterQuestions) chapterQuestions.push(question)
    else chapters.set(question.chapter, [question])
  }

  return [...chapters.values()].flatMap((chapterQuestions) => {
    const basic = chapterQuestions.filter((question) => question.level === "basic")
    const advanced = chapterQuestions.filter((question) => question.level === "advanced")
    return [...basic, ...advanced].map((question, index) => ({
      ...question,
      index,
      total: basic.length + advanced.length,
    }))
  })
}

const allMultipleChoiceQuestions = normalizeMultipleChoice([
  ...generateFlashcardQuestions(flashcards),
  ...multipleChoiceQuestions,
])
const allFillInTheBlankQuestions = normalizeFillInTheBlank([
  ...generateBasicFillInTheBlankQuestions(flashcards),
  ...generateAdvancedFillInTheBlankQuestions(flashcards),
  ...fillInTheBlankQuestions,
])
const allCodingQuestions = normalizeCoding(codingQuestions)

export const problems: Problem[] = [
  ...flashcards.map((problem) => ({ ...problem, kind: "flashcard" as const })),
  ...allMultipleChoiceQuestions.map((problem) => ({
    ...problem,
    kind: "multiple-choice" as const,
  })),
  ...allFillInTheBlankQuestions.map((problem) => ({
    ...problem,
    kind: "fill-in-the-blank" as const,
  })),
  ...allCodingQuestions.map((problem) => ({ ...problem, kind: "coding" as const })),
]
