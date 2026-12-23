import { Fragment, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { modes, problems } from './data/types'
import type { CodingProblem, FillInTheBlankProblem, FlashcardProblem, Mode, MultipleChoiceProblem, Problem } from './data/types'
import GlossaryPage from './GlossaryPage'

const panel = 'rounded-[15px] border border-line bg-white'
const wrap = 'mx-auto w-full max-w-[1536px] px-5 sm:px-8 lg:px-14'
const primary = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-purple px-4 text-sm font-bold text-white hover:bg-[#4e2995] disabled:cursor-not-allowed disabled:bg-[#efedf8] disabled:text-muted'
const secondary = 'inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-soft px-4 text-sm font-bold hover:bg-lavender disabled:cursor-not-allowed disabled:text-muted'
const chip = 'inline-flex items-center rounded-md bg-lavender px-2.5 py-1 font-mono text-xs text-purple'
const eyebrow = 'font-mono text-xs tracking-[1.4px] text-purple'
const pad = (n: number) => String(n).padStart(2, '0')
const listLink = (mode: Mode) => `#/${mode.id}`
const practiceLink = (mode: Mode, problem: Problem) => `${listLink(mode)}/practice/${problem.id}`
const questionTag = (problem: Problem) => problem.kind === 'coding' ? `CHALLENGE ${pad(problem.index)}` : `QUESTION  ${pad(problem.index)} / ${pad(problem.total)}`

function Header({ mode }: { mode?: Mode }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const region = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    close.current?.focus()
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
    }
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !region.current?.contains(event.target)) setOpen(false)
    }
    window.addEventListener('keydown', escape)
    window.addEventListener('pointerdown', outside)
    return () => { window.removeEventListener('keydown', escape); window.removeEventListener('pointerdown', outside) }
  }, [open])
  const links = [{ id: 'home', n: '00', name: 'ホーム', href: '#/' }, ...modes.map(item => ({ ...item, href: listLink(item) }))]
  return (
    <header className="relative z-20 border-b border-line">
      <div className={`${wrap} flex min-h-[71px] items-center justify-between gap-3 max-lg:pl-[58px]`}>
        <a href="#/" className="inline-flex min-h-11 shrink-0 items-center gap-3 font-brand text-lg font-bold" aria-label="C# Studio ホーム">
          <span className="grid size-[42px] place-items-center rounded-[9px] bg-purple text-white">C#</span> C# Studio
        </a>
        <nav aria-label="学習モード" className="hidden items-center gap-1 md:flex">
          {links.map(item => {
            const current = (mode?.id ?? 'home') === item.id
            return <a key={item.id} href={item.href} aria-current={current ? 'location' : undefined} className={`inline-flex min-h-11 items-center rounded-lg px-3 text-xs whitespace-nowrap hover:bg-lavender ${current ? 'font-bold text-purple' : 'text-muted'}`}><span className={current ? 'rounded-lg bg-lavender px-2 py-1.5' : ''}>{item.id === 'home' ? item.name : `${item.n}  ${item.name}`}</span></a>
          })}
        </nav>
        <span className="hidden rounded-lg bg-soft px-3 py-1.5 text-xs text-muted sm:block">C# / 基礎コース</span>
      </div>
      <div ref={region} className="absolute top-[13px] left-1 lg:left-2">
        <button ref={trigger} type="button" aria-label="学習メニューを開く" aria-expanded={open} aria-controls={open ? 'study-menu' : undefined} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-lg border border-line bg-lavender text-purple">
          <span aria-hidden="true" className="grid gap-[3px]">{[0, 1, 2].map(line => <span key={line} className="h-[2px] w-4 rounded-full bg-current" />)}</span>
        </button>
        {open && <div id="study-menu" className={`${panel} absolute top-0 left-0 w-[min(312px,calc(100vw-16px))] origin-top-left animate-menu p-3 shadow-[0_9px_24px_#211a3629]`}>
          <div className="mb-2 flex items-center gap-1"><button ref={close} aria-label="メニューを閉じる" onClick={() => { setOpen(false); trigger.current?.focus() }} className="size-11 rounded-md text-2xl text-purple hover:bg-lavender">×</button><h2 className="text-lg font-bold">学習メニュー</h2></div>
          <nav aria-label="学習メニュー" className="grid gap-1">
            {links.map(item => {
              const current = (mode?.id ?? 'home') === item.id
              return <a key={item.id} href={item.href} onClick={() => { setOpen(false); trigger.current?.focus() }} aria-current={current ? 'location' : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-2.5 text-sm hover:bg-lavender ${current ? 'bg-lavender font-bold text-purple' : 'bg-[#f6f2fd]'}`}><span className="font-mono text-xs text-purple">{item.n}</span>{item.name}{current && <span className="ml-auto rounded bg-white px-2 py-1 text-xs">現在</span>}</a>
            })}
          </nav>
        </div>}
      </div>
    </header>
  )
}

function PageTitle({ number, label, title, description, kind, compactTitle = false, children }: { number: string; label: string; title: string; description: string; kind: 'home' | 'list' | 'practice'; compactTitle?: boolean; children?: ReactNode }) {
  return <section className="flex items-center justify-between gap-4">
    <div className="min-w-0">
      <div className={`flex items-center gap-2.5 ${eyebrow}`}><span className={kind === 'list' ? 'px-2.5 py-1.5' : 'rounded-lg bg-purple px-3 py-1.5 text-white'}>{number}</span><span>{label}</span></div>
      <h1 data-page-title tabIndex={-1} className={`mt-2 font-bold leading-[1.25] tracking-[-0.035em] ${compactTitle ? 'text-xl' : kind === 'list' ? 'text-[32px] md:text-[42px]' : 'text-[34px] md:text-[48px]'}`}>{title}</h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{description}</p>
    </div>
    {children}
  </section>
}

function Home() {
  return <>
    <PageTitle kind="home" number="C#" label="PRACTICE HOME" title="学習モードを選ぶ" description="取り組みたい学習形式を選びましょう。" />
    <section aria-labelledby="modes-title">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="modes-title" className="text-xl font-bold">学習モード</h2><p className="text-[13px] text-muted">{modes.length}つのモード</p></div>
      <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
        {modes.map(mode => <a key={mode.id} href={listLink(mode)} className={`${panel} min-h-[192px] p-5 hover:border-purple hover:bg-[#fdfbff]`}>
          <div className="flex items-center justify-between gap-2"><span className={chip}>{mode.n}</span><span className="font-mono text-xs text-muted">{mode.en}</span></div>
          <h3 className="mt-2 text-2xl font-bold">{mode.name}</h3><p className="mt-0.5 text-sm text-muted">{mode.desc}</p>
          <span className="mt-4 flex items-center justify-between text-[13px] font-bold text-purple">問題一覧を見る <span aria-hidden="true">→</span></span>
        </a>)}
      </div>
    </section>
  </>
}

function QuestionList({ mode, modeProblems }: { mode: Mode; modeProblems: Problem[] }) {
  const groupedProblems = new Map<string, Problem[]>()
  for (const problem of modeProblems) {
    const chapter = problem.chapter ?? ''
    const group = groupedProblems.get(chapter)
    if (group) group.push(problem)
    else groupedProblems.set(chapter, [problem])
  }
  const groups = [...groupedProblems].map(([chapter, problems]) => ({ chapter, problems }))

  return <>
    <nav aria-label="パンくずリスト" className="flex items-center gap-3 text-sm text-muted"><a href="#/" className="inline-flex min-h-11 items-center font-bold text-purple hover:underline">← ホーム</a><span aria-hidden="true">/</span><span aria-current="page">{mode.name}</span></nav>
    <PageTitle kind="list" number={mode.n} label={mode.en} title={`${mode.name}の問題を選ぶ`} description={mode.desc} />
    <section aria-labelledby="questions-title">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="questions-title" className="text-xl font-bold">問題一覧</h2><p className="text-[13px] text-muted">選択できる問題：{modeProblems.length}件</p></div>
      <div className="grid gap-6">
        {groups.map(group => {
          const questions = group.problems.map(problem => <article key={problem.id} className={`${panel} flex flex-wrap items-center justify-between gap-5 p-6`}>
            <div className="min-w-0"><div className="flex flex-wrap items-center gap-2.5"><span className={chip}>{questionTag(problem)}</span>{(problem.kind === 'fill-in-the-blank' || problem.kind === 'coding') && <span className={`${chip} ${problem.level === 'advanced' ? 'bg-[#f4ead4] text-[#80601c]' : ''}`}>{problem.level === 'advanced' ? '応用' : '基礎'}</span>}<span className="text-[13px] text-muted">{problem.topic}</span></div>
              <h4 className={`mt-2 text-[26px] leading-tight ${problem.kind === 'flashcard' ? 'font-mono' : 'font-bold'}`}>{problem.question}</h4><p className="mt-2.5 text-[15px] text-muted">{problem.prompt}</p></div>
            <a href={practiceLink(mode, problem)} className={primary}>この問題を始める <span aria-hidden="true" className="ml-2">→</span></a>
          </article>)

          return <Fragment key={group.chapter || group.problems[0]?.id || 'problem-list'}>
            {(mode.id === 'cards' || mode.id === 'quiz' || mode.id === 'syntax' || mode.id === 'coding') && group.chapter === '第1章 C#の概要・環境構築' && <div className="flex items-center gap-4 py-1">
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
              <h3 className="shrink-0 rounded-lg bg-lavender px-3 py-1.5 text-sm font-bold text-purple">田中ゼミC#講習準拠</h3>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>}
            {group.chapter
              ? <details className={`${panel} overflow-hidden`}>
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 px-5 py-3 hover:bg-tip">
                  <h3 className="text-lg font-bold">{group.chapter}</h3><span className={chip}>{group.problems.length}問</span>
                </summary>
                <div className="grid gap-4 border-t border-line p-4 sm:p-5">{questions}</div>
              </details>
              : <section className="grid gap-4">{questions}</section>}
          </Fragment>
        })}
      </div>
    </section>
  </>
}

function Sidebar({ problem, done, completedCount }: { problem: Problem; done: boolean; completedCount: number }) {
  if (problem.kind === 'coding') return <aside className="grid content-start gap-4">
    <section className={`${panel} p-[18px]`}>
      <div className="flex items-center justify-between gap-2"><span className={eyebrow}>{questionTag(problem)}</span><span className="rounded bg-[#dff4e9] px-2 py-1 text-xs font-bold text-[#176749]">{problem.topic}</span></div>
      <h2 className="mt-2 text-[23px] font-bold">{problem.question}</h2><p className="mt-2 text-[13px] leading-relaxed text-muted">{problem.prompt}</p>
      <h3 className="mt-3 border-t border-line pt-2 text-sm font-bold">条件</h3>
      <ul className="mt-2 list-inside list-disc text-xs leading-relaxed text-muted">{problem.constraints.map(constraint => <li key={constraint}>{constraint}</li>)}</ul>
    </section>
    <section className="rounded-[15px] border border-line bg-tip p-[18px]"><h3 className={eyebrow}>EXAMPLE</h3><div className="mt-2 grid gap-1 rounded-lg border border-line bg-paper p-2.5 font-mono text-xs"><p>入力 [{problem.example.input.join(', ')}]</p><p className="font-bold text-[#176749]">出力 {problem.example.output}</p></div><p className="mt-2 font-mono text-xs text-muted">{problem.example.explanation}</p></section>
  </aside>

  const unit = problem.kind === 'flashcard' ? '枚' : '問'
  return <aside className="grid content-start gap-4">
    <section className={`${panel} p-[18px]`}>
      <p className={eyebrow}>SESSION</p><h2 className="mt-3 border-b border-line pb-3 text-lg font-bold">{problem.topic}</h2>
      <dl className="mt-3 grid gap-3 text-xs">
        {[['全体', problem.total], ['完了済み', completedCount], [done ? '残り' : '残り（この問題を含む）', problem.total - completedCount]].map(([label, value], i) => <div key={label} className="flex justify-between gap-2"><dt className="text-muted">{label}</dt><dd className={`font-bold ${i === 1 ? 'text-[#176749]' : ''}`}>{value}{unit}</dd></div>)}
      </dl>
    </section>
    <section className="rounded-[15px] border border-line bg-tip p-[18px]"><p className={eyebrow}>QUICK TIP</p><h2 className="mt-2 text-base font-bold">{problem.tip}</h2><p className="mt-2 text-[13px] leading-relaxed text-muted">{problem.hint}</p></section>
  </aside>
}

function Flashcard({ problem, previousHref, nextHref, nextLabel, onComplete }: { problem: FlashcardProblem; previousHref?: string; nextHref: string; nextLabel: string; onComplete: (done: boolean) => void }) {
  const [back, setBack] = useState(false)
  const [animating, setAnimating] = useState(false)
  const [explain, setExplain] = useState(false)
  const [rating, setRating] = useState('')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  function flip() {
    if (animating) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setBack(!back); return }
    setAnimating(true)
    timers.current = [window.setTimeout(() => setBack(!back), 140), window.setTimeout(() => setAnimating(false), 330)]
  }
  return <>
    <button type="button" aria-pressed={back} aria-label={back ? 'カードの表に戻す' : 'カードを裏返す'} onClick={flip} className={`mt-[18px] flex min-h-[294px] w-full flex-col rounded-xl border border-[#d9ccef] p-5 text-ink ${back ? 'bg-[#f1ebfc]' : 'bg-paper'} ${animating ? 'animate-flip' : ''}`}>
      <span className="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.6px] text-muted"><span className={chip}>{back ? 'BACK SIDE' : 'FRONT SIDE'}</span><span className="text-xs text-purple">{back ? 'クリックで表に戻る' : 'クリックで裏返す'}</span><span>{problem.deckLabel}&nbsp; / &nbsp;{pad(problem.index)}</span></span>
      <span className="mt-[29px] grid w-full justify-items-center gap-3 text-center">
        <span className={`leading-tight tracking-[-0.04em] text-purple ${back ? 'text-[28px] font-bold sm:text-[34px]' : 'font-mono text-[48px] sm:text-[57px]'}`}>{back ? problem.backTitle : problem.frontTerm}</span>
        <span className="text-base font-bold">{back ? problem.backDescription : problem.frontPrompt}</span>
        <span className="text-[13px] text-muted">{back ? problem.backExample : problem.frontHint}</span>
      </span>
    </button>
    <div className="mt-[18px] flex flex-wrap justify-center gap-2.5">
      {previousHref ? <a href={previousHref} className={secondary}>← 前のカード</a> : <button type="button" disabled className={secondary}>← 前のカード</button>}
      <button type="button" aria-expanded={explain} onClick={() => setExplain(!explain)} className={primary}>解説</button>
      <a href={nextHref} className={secondary}>{nextLabel}</a>
    </div>
    {explain && <div className="mt-4 rounded-xl border border-line bg-tip p-4">
      <h3 className="font-bold">{problem.frontTerm} の解説</h3><p className="mt-2 whitespace-pre-wrap text-sm text-muted">{problem.explanation}</p>
      <div className="mt-3 flex flex-wrap gap-2">{['正解だった', '不正解だった'].map(label => <button key={label} type="button" aria-pressed={rating === label} onClick={() => { setRating(label); onComplete(label === '正解だった') }} className={rating === label ? primary : secondary}>{label}</button>)}</div>
      <p role="status" className="mt-2 text-sm text-muted">{rating ? `自己評価：${rating}` : ''}</p>
    </div>}
  </>
}

function Quiz({ problem, nextHref, nextLabel, onComplete }: { problem: MultipleChoiceProblem | FillInTheBlankProblem; nextHref?: string; nextLabel?: string; onComplete: (done: boolean) => void }) {
  const fillIn = problem.kind === 'fill-in-the-blank'
  const isMultipleChoice = problem.kind === 'multiple-choice'
  const [value, setValue] = useState(fillIn ? '' : problem.options[0]?.id ?? '')
  const [checked, setChecked] = useState(false)
  const [showCandidates, setShowCandidates] = useState(false)
  const valid = fillIn ? value === problem.correctAnswer : value === problem.correctOptionId
  function select(next: string) { setValue(next); setChecked(false) }
  const hasNextAction = checked && (isMultipleChoice || fillIn) && nextHref
  return <form className="mt-3.5" onSubmit={event => { event.preventDefault(); if (checked) return; setChecked(true); onComplete(valid) }}>
    <h2 className="text-[26px] font-bold leading-tight">{problem.question}</h2><p className="mt-1.5 text-sm text-muted">{problem.prompt}</p>
    {fillIn ? <>
      <div className="mt-4 overflow-hidden rounded-[10px] border border-line bg-paper">
        <div className="flex justify-between bg-soft px-3 py-3 font-mono text-xs">Loop.cs <span className="text-purple">C#</span></div>
        <pre className="overflow-auto p-3.5 font-code text-sm leading-[23px]">{problem.codeTemplate.split('\n').map((line, i) => {
          const blankMarker = '{{blank}}'
          const blankIndex = line.indexOf(blankMarker)
          return <span className="block" key={i}><span aria-hidden="true" className="mr-4 font-mono text-xs text-muted">{pad(i + 1)}</span>{blankIndex < 0 ? line : <>{line.slice(0, blankIndex)}<span className="text-purple">{value || '[____]'}</span>{line.slice(blankIndex + blankMarker.length)}</>}</span>
        })}</pre>
      </div>
      <fieldset className="mt-3.5"><legend className="mb-1.5 text-xs font-bold">キーワード</legend>
        <div className="rounded-lg border border-[#a489cf] px-3 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <input
              type="text"
              value={value}
              onChange={event => select(event.target.value)}
              disabled={checked}
              autoComplete="off"
              spellCheck={false}
              aria-label="空欄に入るキーワード"
              placeholder="キーワードを入力"
              className="min-h-11 min-w-0 flex-1 border-0 bg-transparent px-1 font-mono text-sm text-ink outline-none placeholder:text-muted disabled:text-muted"
            />
            <button type="button" aria-pressed={showCandidates} onClick={() => setShowCandidates(!showCandidates)} className={secondary}>
              回答候補：{showCandidates ? '表示中' : '非表示'}
            </button>
          </div>
          {showCandidates && <div className="mt-2 flex flex-wrap gap-1.5">{problem.choices.map(item => <button key={item} type="button" disabled={checked} onClick={() => select(item)} className={`${chip} ${value === item ? 'bg-purple text-white' : ''}`}>{item}</button>)}</div>}
        </div>
      </fieldset>
    </> : <fieldset className="mt-3.5 grid gap-2"><legend className="sr-only">選択肢</legend>
      {problem.options.map(option => {
        const selected = value === option.id
        return <label key={option.id} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-1.5 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-purple ${selected ? 'border-[#9564e8] bg-lavender' : 'border-line bg-paper hover:bg-tip'}`}>
          <input className="sr-only" type="radio" name="answer" value={option.id} checked={selected} onChange={() => select(option.id)} /><span className={`grid size-7 shrink-0 place-items-center rounded-md font-mono text-xs ${selected ? 'bg-purple text-white' : 'bg-soft text-muted'}`}>{option.id}</span><span className="flex-1">{option.text}</span><span aria-hidden="true" className={`size-[14px] shrink-0 rounded-full border ${selected ? 'border-purple bg-purple' : 'border-[#a59ab8]'}`} />
        </label>
      })}
    </fieldset>}
    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5"><p className="text-xs text-muted">{value ? `選択中：${value}` : '候補を1つ選んでください。'}</p>{hasNextAction ? <a href={nextHref} className={primary}>{nextLabel ?? '次の問題へ →'}</a> : <button disabled={!value} className={primary} type="submit">回答を確認 →</button>}</div>
    {checked && <div role="status" className="mt-3 rounded-lg bg-tip p-3 text-sm"><strong className={valid ? 'text-[#176749]' : 'text-purple'}>{valid ? '正解です！' : '不正解です。'}</strong><p className="mt-1 whitespace-pre-wrap text-muted">{problem.feedback}</p></div>}
  </form>
}

function Coding({ problem, nextHref, nextLabel, onComplete }: { problem: CodingProblem; nextHref?: string; nextLabel?: string; onComplete: (done: boolean) => void }) {
  const [code, setCode] = useState(problem.starterCode)
  const [result, setResult] = useState<{ submitted: boolean; tests: { input: number[]; expected: number; actual: number }[] } | null>(null)
  const [unsupported, setUnsupported] = useState(false)
  const [executing, setExecuting] = useState(false)
  const [executionError, setExecutionError] = useState('')
  async function run(submitted: boolean) {
    setExecuting(true)
    setUnsupported(false)
    setExecutionError('')
    setResult(null)
    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          methodName: problem.methodName,
          tests: problem.testCases,
        }),
      })
      const data = await response.json() as {
        error?: string
        results?: { input: number[]; expected: number; actual: number; passed: boolean }[]
      }
      if (!response.ok || !data.results) {
        setExecutionError(data.error || 'コードを実行できませんでした。')
        return
      }
      setResult({
        submitted,
        tests: data.results.map(test => ({
          input: test.input,
          expected: test.expected,
          actual: test.actual,
        })),
      })
      if (submitted) onComplete(data.results.every(test => test.passed))
    } catch (error) {
      setExecutionError(error instanceof Error ? error.message : 'コード実行サービスに接続できませんでした。')
    } finally {
      setExecuting(false)
    }
  }
  const matches = problem.samples.find(sample => sample.code === code)
  const passed = result?.tests.filter(test => test.expected === test.actual).length ?? 0
  return <section className={`${panel} min-w-0 overflow-hidden`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-soft p-[15px] font-mono text-sm"><span><span className={`${chip} mr-2`}>{problem.language}</span>Solution.cs</span><span className="text-xs tracking-wider text-muted">{problem.runtime}</span></div>
    <div className="relative max-h-[330px] min-h-[272px] overflow-auto bg-paper px-4 py-4 focus-within:ring-2 focus-within:ring-inset focus-within:ring-purple">
      <div className="relative min-w-[470px] font-code text-sm leading-6">
        <div aria-hidden="true" className="pointer-events-none">
          {code.split('\n').map((line, i) => <div key={i} className={`flex min-h-6 whitespace-pre ${i === 6 && code === problem.starterCode ? 'bg-lavender' : ''}`}><span className="w-9 shrink-0 p-0.5 pl-1.5 font-mono text-xs leading-5 text-muted">{pad(i + 1)}</span><span>{line.trimStart().startsWith('//') ? <span className="text-[#176749]">{line}</span> : line.split(/\b(using|public|static|class|int|return|foreach|in|if)\b/).map((part, j) => j % 2 ? <span className="text-purple" key={j}>{part}</span> : part)}</span></div>)}
        </div>
        <textarea aria-label="C# ソースコード" wrap="off" spellCheck={false} value={code} onChange={event => { setCode(event.target.value); setResult(null); setUnsupported(false); setExecutionError('') }} className="absolute inset-y-0 left-9 w-[calc(100%-36px)] resize-none overflow-hidden bg-transparent text-transparent caret-ink outline-none selection:bg-[#9564e844]" />
      </div>
    </div>
    <div className="border-y border-line px-3.5 py-1.5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted"><strong>テスト用の候補：</strong>{problem.samples.map(sample => <button key={sample.name} type="button" aria-pressed={matches?.name === sample.name} className="inline-flex min-h-11 items-center" onClick={() => { setCode(sample.code); setResult(null); setUnsupported(false); setExecutionError('') }}><span className={chip}>{sample.name}</span></button>)}<span className="text-purple">{matches?.name ?? 'カスタムコード'}</span></div>
      <div className="flex flex-wrap items-center justify-between gap-2 py-2"><span className="text-xs text-muted"><span className="mr-2 text-[#176749]" aria-hidden="true">●</span>{executing ? '実行中' : result ? `${passed} / ${result.tests.length} 件成功` : unsupported ? '実行対象外' : '実行待ち'}</span><div className="flex gap-2"><button type="button" disabled={executing} className={`${secondary} bg-lavender text-purple`} onClick={() => run(false)}>{executing ? '実行中…' : '▷ 実行'}</button><button type="button" disabled={executing} className={primary} onClick={() => run(true)}>提出 →</button>{result && nextHref && <a href={nextHref} className={primary}>{nextLabel ?? '次の問題へ →'}</a>}</div></div>
    </div>
    <div aria-live="polite" className="bg-paper p-4">
      <p className={eyebrow}>OUTPUT &nbsp;/&nbsp; 実行結果</p>
      <p className="mt-1 text-[13px] text-muted">{executionError ? executionError : executing ? 'コードをコンパイルしてテストケースを実行しています…' : unsupported ? '実行対象外のコードです。' : result ? `${result.submitted ? '提出結果' : 'テスト結果'}：${passed} / ${result.tests.length} 件成功（外部C#実行サービス）` : '「実行」を押すと、ここにテスト結果が表示されます。'}</p>
      {result && <ul className="mt-2 grid gap-1 text-sm">{result.tests.map((test, i) => <li key={i}>[{test.input.join(', ')}]：{test.actual}（期待値 {test.expected}）— {test.actual === test.expected ? '成功' : '失敗'}</li>)}</ul>}
    </div>
  </section>
}

function Practice({ mode, problem, done, completedCount, previousHref, nextHref, nextLabel, complete }: { mode: Mode; problem: Problem; done: boolean; completedCount: number; previousHref?: string; nextHref?: string; nextLabel?: string; complete: (value: boolean) => void }) {
  const studyModeBadge = <div className={`${panel} hidden shrink-0 items-center gap-3 px-3.5 py-3.5 sm:flex`}><span aria-hidden="true" className="font-mono text-xl text-purple">{mode.icon}</span><div><p className="font-mono text-[10px] tracking-wider text-muted">STUDY MODE</p><p className="mt-0.5 text-[13px] font-bold">{mode.study}</p></div></div>
  const chapterTitle = problem.kind === 'flashcard' || problem.kind === 'multiple-choice' || problem.kind === 'fill-in-the-blank' || problem.kind === 'coding' ? problem.chapter : undefined
  return <>
    <PageTitle kind="practice" number={mode.n} label={mode.practiceLabel} title={chapterTitle ?? mode.title} description={mode.intro} compactTitle={Boolean(chapterTitle)}>
      {studyModeBadge}
    </PageTitle>
    <div className={`grid items-start gap-6 ${problem.kind === 'coding' ? 'lg:grid-cols-[minmax(0,1fr)_326px]' : 'lg:grid-cols-[minmax(0,1fr)_300px]'}`}>
      {problem.kind === 'coding' ? <Coding problem={problem} nextHref={nextHref} nextLabel={nextLabel} onComplete={complete} /> : <section className={`${panel} min-w-0 p-5 sm:p-6`}>
        <div className="flex items-center justify-between gap-3"><p className={eyebrow}>{mode.label}</p><p className="whitespace-pre font-mono text-xs tracking-wide text-muted">{questionTag(problem)}</p></div>
        <div className="mt-4 h-[3px] rounded-full bg-line" role="progressbar" aria-label="学習セッションの進捗" aria-valuemin={0} aria-valuemax={problem.total} aria-valuenow={problem.kind === 'flashcard' ? problem.index + 1 : problem.index}><div className="h-full rounded-full bg-purple" style={{ width: `${(problem.kind === 'flashcard' ? problem.index + 1 : problem.index) / problem.total * 100}%` }} /></div>
        {problem.kind === 'flashcard'
          ? <Flashcard problem={problem} previousHref={previousHref} nextHref={nextHref ?? listLink(mode)} nextLabel={nextLabel ?? '次のカード →'} onComplete={complete} />
          : <Quiz problem={problem} nextHref={nextHref} nextLabel={nextLabel} onComplete={complete} />}
      </section>}
      <Sidebar problem={problem} done={done} completedCount={completedCount} />
    </div>
  </>
}

export default function App() {
  const [path, setPath] = useState('')
  const [completed, setCompleted] = useState<Record<string, boolean>>({})
  useEffect(() => {
    const change = () => setPath(window.location.hash)
    change()
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const previousPath = useRef(path)
  useEffect(() => {
    if (path !== previousPath.current) {
      previousPath.current = path
      window.scrollTo(0, 0)
      document.querySelector<HTMLElement>('[data-page-title]')?.focus({ preventScroll: true })
    }
  }, [path])
  const [, slug, section, requestedProblemId] = path.split('/')
  const mode = modes.find(item => item.id === slug)
  const modeProblems = mode ? problems.filter(item => item.modeId === mode.id) : []
  const problem = mode
    ? requestedProblemId
      ? modeProblems.find(item => item.id === requestedProblemId)
      : modeProblems[0]
    : undefined
  const flashcardProblems = modeProblems.filter((item): item is FlashcardProblem => item.kind === 'flashcard')
  const chapterFlashcards = problem?.kind === 'flashcard'
    ? flashcardProblems.filter(item => item.chapter === problem.chapter)
    : []
  const flashcardIndex = problem?.kind === 'flashcard'
    ? chapterFlashcards.findIndex(item => item.id === problem.id)
    : -1
  const previousFlashcard = flashcardIndex > 0 ? chapterFlashcards[flashcardIndex - 1] : undefined
  const nextFlashcard = flashcardIndex >= 0 && flashcardIndex < chapterFlashcards.length - 1
    ? chapterFlashcards[flashcardIndex + 1]
    : undefined
  const chapterMultipleChoice = problem?.kind === 'multiple-choice'
    ? modeProblems.filter((item): item is MultipleChoiceProblem => item.kind === 'multiple-choice' && item.chapter === problem.chapter)
    : []
  const multipleChoiceIndex = problem?.kind === 'multiple-choice'
    ? chapterMultipleChoice.findIndex(item => item.id === problem.id)
    : -1
  const nextMultipleChoice = multipleChoiceIndex >= 0 && multipleChoiceIndex < chapterMultipleChoice.length - 1
    ? chapterMultipleChoice[multipleChoiceIndex + 1]
    : undefined
  const chapterFillInTheBlank = problem?.kind === 'fill-in-the-blank'
    ? modeProblems.filter((item): item is FillInTheBlankProblem => item.kind === 'fill-in-the-blank' && item.chapter === problem.chapter)
    : []
  const fillInTheBlankIndex = problem?.kind === 'fill-in-the-blank'
    ? chapterFillInTheBlank.findIndex(item => item.id === problem.id)
    : -1
  const nextFillInTheBlank = fillInTheBlankIndex >= 0 && fillInTheBlankIndex < chapterFillInTheBlank.length - 1
    ? chapterFillInTheBlank[fillInTheBlankIndex + 1]
    : undefined
  const chapterCoding = problem?.kind === 'coding'
    ? modeProblems.filter((item): item is CodingProblem => item.kind === 'coding' && item.chapter === problem.chapter)
    : []
  const codingIndex = problem?.kind === 'coding'
    ? chapterCoding.findIndex(item => item.id === problem.id)
    : -1
  const nextCoding = codingIndex >= 0 && codingIndex < chapterCoding.length - 1
    ? chapterCoding[codingIndex + 1]
    : undefined
  const done = problem ? !!completed[problem.id] : false
  const completedCount = problem?.kind === 'flashcard'
    ? chapterFlashcards.filter(item => completed[item.id]).length
    : problem?.kind === 'coding'
      ? modeProblems.filter(item => item.kind === 'coding' && item.chapter === problem.chapter && completed[item.id]).length
    : problem
      ? modeProblems.filter(item => (!problem.chapter || item.chapter === problem.chapter) && completed[item.id]).length
      : 0
  const practice = Boolean(mode && section === 'practice' && problem)
  return <div className="flex min-h-dvh flex-col bg-workspace text-ink">
    <Header mode={mode} />
    <main key={path} className={`${wrap} flex flex-1 flex-col gap-7 pb-9 ${practice ? 'pt-[37px]' : mode ? 'pt-[32px]' : 'pt-[46px]'}`}>
      {mode?.id === 'glossary'
        ? <GlossaryPage />
        : mode ? practice && problem
          ? <Practice
          mode={mode}
          problem={problem}
          done={done}
          completedCount={completedCount}
          previousHref={previousFlashcard ? practiceLink(mode, previousFlashcard) : undefined}
          nextHref={problem.kind === 'multiple-choice'
            ? nextMultipleChoice ? practiceLink(mode, nextMultipleChoice) : listLink(mode)
            : problem.kind === 'fill-in-the-blank'
            ? nextFillInTheBlank ? practiceLink(mode, nextFillInTheBlank) : listLink(mode)
            : problem.kind === 'coding'
            ? nextCoding ? practiceLink(mode, nextCoding) : listLink(mode)
            : nextFlashcard ? practiceLink(mode, nextFlashcard) : listLink(mode)}
          nextLabel={problem.kind === 'multiple-choice'
            ? nextMultipleChoice ? '次の問題へ →' : '四択問題一覧へ →'
            : problem.kind === 'fill-in-the-blank'
            ? nextFillInTheBlank ? '次の問題へ →' : '穴埋め問題一覧へ →'
            : problem.kind === 'coding'
            ? nextCoding ? '次の問題へ →' : 'コーディング問題一覧へ →'
            : nextFlashcard ? '次のカード →' : 'カード一覧へ'}
          complete={value => setCompleted(current => ({ ...current, [problem.id]: value }))}
          />
          : <QuestionList mode={mode} modeProblems={modeProblems} />
        : <Home />}
    </main>
    <footer className="border-t border-line"><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-[17px] text-xs text-muted`}><span className="font-mono tracking-[1.4px]">C# STUDIO &nbsp;/&nbsp; PRACTICE WORKSPACE</span><span>C# の基礎を、ひとつずつ。</span></div></footer>
  </div>
}
