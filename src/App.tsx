import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const modes = [
  { id: 'cards', n: '01', name: 'カード', en: 'FLASHCARDS', label: 'ACTIVE RECALL', title: 'フラッシュカード', desc: 'カードをめくって、C#の用語や型を復習する。', intro: '用語の意味を思い出してから、カードをめくって答え合わせ。', icon: '◇', study: '用語を思い出す', question: 'List<T>', prompt: 'どんなときに使う型？', index: 3, total: 12, topic: 'コレクション', tip: '型引数に注目', hint: '<T> の部分には要素の型が入ります。List<int> なら整数を格納できます。' },
  { id: 'quiz', n: '02', name: '四択', en: 'MULTIPLE CHOICE', label: 'MULTIPLE CHOICE', title: '語彙クイズ', desc: '4つの選択肢から、正しい説明を選ぶ。', intro: '4つの選択肢から、C#の用語に合う説明を選ぼう。', icon: '◈', study: '意味を選ぶ', question: 'readonly の説明として正しいのは？', prompt: '正しいものを1つ選択してください。', index: 4, total: 10, topic: '修飾子と型', tip: '定数との違い', hint: 'readonly フィールドと const 定数では、値を決めるタイミングが異なります。' },
  { id: 'syntax', n: '03', name: '穴埋め', en: 'FILL IN THE BLANK', label: 'FILL IN THE BLANK', title: '言語要素の穴埋め', desc: 'コードの空欄を埋めて、C#の構文を身につける。', intro: 'コードの空欄を埋めて、C#の構文を身につけよう。', icon: '［ ］', study: '構文を補う', question: 'foreach 文を完成させよう', prompt: 'コレクションを反復処理するために、空欄に入るキーワードを答えてください。', index: 2, total: 8, topic: 'ループと分岐', tip: 'foreach のヒント', hint: '要素を表す変数とコレクションの間をつなぐキーワードを思い出しましょう。' },
  { id: 'coding', n: '04', name: 'コーディング', en: 'CODING', label: 'CODING LAB', title: 'コーディング演習', desc: '問題を読み、C#で解答を書く。', intro: '問題を読み、ブラウザ上のエディタでC#コードを書いてみよう。', icon: '>_', study: 'コードを書く', question: '偶数の合計', prompt: '整数配列 numbers を受け取り、偶数だけを合計して返す SumEven メソッドを完成させてください。', index: 1, total: 1, topic: '初級', tip: '', hint: '' },
] as const
type Mode = (typeof modes)[number]
type ModeId = Mode['id']

const panel = 'rounded-[15px] border border-line bg-white'
const wrap = 'mx-auto w-full max-w-[1536px] px-5 sm:px-8 lg:px-14'
const primary = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-purple px-4 text-sm font-bold text-white hover:bg-[#4e2995] disabled:cursor-not-allowed disabled:bg-[#efedf8] disabled:text-muted'
const secondary = 'inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-soft px-4 text-sm font-bold hover:bg-lavender disabled:cursor-not-allowed disabled:text-muted'
const chip = 'inline-flex items-center rounded-md bg-lavender px-2.5 py-1 font-mono text-xs text-purple'
const eyebrow = 'font-mono text-xs tracking-[1.4px] text-purple'
const pad = (n: number) => String(n).padStart(2, '0')
const listLink = (mode: Mode) => `#/${mode.id}`
const practiceLink = (mode: Mode) => `${listLink(mode)}/practice`
const questionTag = (mode: Mode) => mode.id === 'coding' ? 'CHALLENGE 01' : `QUESTION  ${pad(mode.index)} / ${pad(mode.total)}`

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

function PageTitle({ number, label, title, description, kind, children }: { number: string; label: string; title: string; description: string; kind: 'home' | 'list' | 'practice'; children?: ReactNode }) {
  return <section className="flex items-center justify-between gap-4">
    <div className="min-w-0">
      <div className={`flex items-center gap-2.5 ${eyebrow}`}><span className={kind === 'list' ? 'px-2.5 py-1.5' : 'rounded-lg bg-purple px-3 py-1.5 text-white'}>{number}</span><span>{label}</span></div>
      <h1 data-page-title tabIndex={-1} className={`mt-2 font-bold leading-[1.25] tracking-[-0.035em] ${kind === 'list' ? 'text-[32px] md:text-[42px]' : 'text-[34px] md:text-[48px]'}`}>{title}</h1>
      <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{description}</p>
    </div>
    {children}
  </section>
}

function Home() {
  return <>
    <PageTitle kind="home" number="C#" label="PRACTICE HOME" title="学習モードを選ぶ" description="4つの学習モードから、取り組みたい形式を選びましょう。" />
    <section aria-labelledby="modes-title">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="modes-title" className="text-xl font-bold">学習モード</h2><p className="text-[13px] text-muted">4つのモード</p></div>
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

function QuestionList({ mode }: { mode: Mode }) {
  return <>
    <nav aria-label="パンくずリスト" className="flex items-center gap-3 text-sm text-muted"><a href="#/" className="inline-flex min-h-11 items-center font-bold text-purple hover:underline">← ホーム</a><span aria-hidden="true">/</span><span aria-current="page">{mode.name}</span></nav>
    <PageTitle kind="list" number={mode.n} label={mode.en} title={`${mode.name}の問題を選ぶ`} description={mode.desc} />
    <section aria-labelledby="questions-title">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="questions-title" className="text-xl font-bold">問題一覧</h2><p className="text-[13px] text-muted">選択できる問題：1件</p></div>
      <article className={`${panel} flex flex-wrap items-center justify-between gap-5 p-6`}>
        <div className="min-w-0"><div className="flex flex-wrap items-center gap-2.5"><span className={chip}>{questionTag(mode)}</span><span className="text-[13px] text-muted">{mode.topic}</span></div>
          <h3 className={`mt-2 text-[26px] leading-tight ${mode.id === 'cards' ? 'font-mono' : 'font-bold'}`}>{mode.question}</h3><p className="mt-2.5 text-[15px] text-muted">{mode.prompt}</p></div>
        <a href={practiceLink(mode)} className={primary}>この問題を始める <span aria-hidden="true" className="ml-2">→</span></a>
      </article>
    </section>
  </>
}

function Sidebar({ mode, done }: { mode: Mode; done: boolean }) {
  const completed = mode.index - 1 + Number(done)
  if (mode.id === 'coding') return <aside className="grid content-start gap-4">
    <section className={`${panel} p-[18px]`}>
      <div className="flex items-center justify-between gap-2"><span className={eyebrow}>CHALLENGE 01</span><span className="rounded bg-[#dff4e9] px-2 py-1 text-xs font-bold text-[#176749]">初級</span></div>
      <h2 className="mt-2 text-[23px] font-bold">{mode.question}</h2><p className="mt-2 text-[13px] leading-relaxed text-muted">{mode.prompt}</p>
      <h3 className="mt-3 border-t border-line pt-2 text-sm font-bold">条件</h3>
      <ul className="mt-2 list-inside list-disc text-xs leading-relaxed text-muted"><li>配列の長さは 0〜100</li><li>要素は −1,000〜1,000 の整数</li><li>偶数がなければ 0 を返す</li></ul>
    </section>
    <section className="rounded-[15px] border border-line bg-tip p-[18px]"><h3 className={eyebrow}>EXAMPLE</h3><div className="mt-2 grid gap-1 rounded-lg border border-line bg-paper p-2.5 font-mono text-xs"><p>入力 [1, 2, 3, 4, 6]</p><p className="font-bold text-[#176749]">出力 12</p></div><p className="mt-2 font-mono text-xs text-muted">2 + 4 + 6 = 12</p></section>
  </aside>

  const unit = mode.id === 'cards' ? '枚' : '問'
  return <aside className="grid content-start gap-4">
    <section className={`${panel} p-[18px]`}>
      <p className={eyebrow}>SESSION</p><h2 className="mt-3 border-b border-line pb-3 text-lg font-bold">{mode.topic}</h2>
      <dl className="mt-3 grid gap-3 text-xs">
        {[['全体', mode.total], ['完了済み', completed], [done ? '残り' : '残り（この問題を含む）', mode.total - completed]].map(([label, value], i) => <div key={label} className="flex justify-between gap-2"><dt className="text-muted">{label}</dt><dd className={`font-bold ${i === 1 ? 'text-[#176749]' : ''}`}>{value}{unit}</dd></div>)}
      </dl>
    </section>
    <section className="rounded-[15px] border border-line bg-tip p-[18px]"><p className={eyebrow}>QUICK TIP</p><h2 className="mt-2 text-base font-bold">{mode.tip}</h2><p className="mt-2 text-[13px] leading-relaxed text-muted">{mode.hint}</p></section>
  </aside>
}

function Flashcard({ onComplete }: { onComplete: (done: boolean) => void }) {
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
      <span className="flex w-full flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.6px] text-muted"><span className={chip}>{back ? 'BACK SIDE' : 'FRONT SIDE'}</span><span className="text-xs text-purple">{back ? 'クリックで表に戻る' : 'クリックで裏返す'}</span><span>COLLECTIONS&nbsp; / &nbsp;03</span></span>
      <span className="mt-[29px] grid w-full justify-items-center gap-3 text-center">
        <span className={`leading-tight tracking-[-0.04em] text-purple ${back ? 'text-[28px] font-bold sm:text-[34px]' : 'font-mono text-[48px] sm:text-[57px]'}`}>{back ? '順序付きの可変長リスト' : 'List<T>'}</span>
        <span className="text-base font-bold">{back ? '要素の追加・削除ができ、T で要素の型を指定します。' : 'どんなときに使う型？'}</span>
        <span className="text-[13px] text-muted">{back ? '例：List<int> は整数のリスト' : '追加・削除・型の3点を思い出してみよう。'}</span>
      </span>
    </button>
    <div className="mt-[18px] flex flex-wrap justify-center gap-2.5">
      <button type="button" disabled className={secondary}>← 前のカード</button><button type="button" aria-expanded={explain} onClick={() => setExplain(!explain)} className={primary}>解説</button><button type="button" disabled className={secondary}>次のカード →</button>
    </div>
    {explain && <div className="mt-4 rounded-xl border border-line bg-tip p-4">
      <h3 className="font-bold">List&lt;T&gt; の解説</h3><p className="mt-2 text-sm text-muted">順序を保ちながら要素を追加・削除できるコレクションです。T に要素の型を指定します。</p>
      <div className="mt-3 flex flex-wrap gap-2">{['正解だった', '不正解だった'].map(label => <button key={label} type="button" aria-pressed={rating === label} onClick={() => { setRating(label); onComplete(true) }} className={rating === label ? primary : secondary}>{label}</button>)}</div>
      <p role="status" className="mt-2 text-sm text-muted">{rating ? `自己評価：${rating}` : ''}</p>
    </div>}
  </>
}

const options = [
  '値は、宣言時またはコンストラクター内で代入できる。',
  '変数の型は、実行時まで決まらない。',
  '同じクラスからでもフィールドの値を読み取れない。',
  '値は、コンパイル時に確定した定数でなければならない。',
]

function Quiz({ mode, onComplete }: { mode: Mode; onComplete: (done: boolean) => void }) {
  const syntax = mode.id === 'syntax'
  const [value, setValue] = useState(syntax ? '' : 'A')
  const [checked, setChecked] = useState(false)
  const valid = value === (syntax ? 'in' : 'A')
  function select(next: string) { setValue(next); setChecked(false) }
  return <form className="mt-3.5" onSubmit={event => { event.preventDefault(); setChecked(true); onComplete(valid) }}>
    <h2 className="text-[26px] font-bold leading-tight">{mode.question}</h2><p className="mt-1.5 text-sm text-muted">{mode.prompt}</p>
    {syntax ? <>
      <div className="mt-4 overflow-hidden rounded-[10px] border border-line bg-paper">
        <div className="flex justify-between bg-soft px-3 py-3 font-mono text-xs">Loop.cs <span className="text-purple">C#</span></div>
        <pre className="overflow-auto p-3.5 font-code text-sm leading-[23px]">{['int[] numbers = { 1, 2, 3 };', <>foreach (var n <span className="text-purple">{value || '[____]'}</span> numbers)</>, '{', '    Console.WriteLine(n);', '}'].map((line, i) => <span className="block" key={i}><span aria-hidden="true" className="mr-4 font-mono text-xs text-muted">{pad(i + 1)}</span>{line}</span>)}</pre>
      </div>
      <fieldset className="mt-3.5"><legend className="mb-1.5 text-xs font-bold">キーワード</legend>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#a489cf] px-3 py-1"><span className="text-[13px] text-muted">{value || 'キーワードを選択'}</span>
          <div className="flex gap-1.5">{['of', 'in', 'as'].map(item => <label key={item} className="inline-flex min-h-11 cursor-pointer items-center"><input className="peer sr-only" type="radio" name="keyword" value={item} checked={value === item} onChange={() => select(item)} /><span className={`${chip} peer-checked:bg-purple peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-purple peer-focus-visible:ring-offset-2`}>{item}</span></label>)}</div>
        </div>
      </fieldset>
    </> : <fieldset className="mt-3.5 grid gap-2"><legend className="sr-only">選択肢</legend>
      {options.map((option, i) => {
        const letter = 'ABCD'[i]
        const selected = value === letter
        return <label key={letter} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-1.5 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-purple ${selected ? 'border-[#9564e8] bg-lavender' : 'border-line bg-paper hover:bg-tip'}`}>
          <input className="sr-only" type="radio" name="answer" value={letter} checked={selected} onChange={() => select(letter)} /><span className={`grid size-7 shrink-0 place-items-center rounded-md font-mono text-xs ${selected ? 'bg-purple text-white' : 'bg-soft text-muted'}`}>{letter}</span><span className="flex-1">{option}</span><span aria-hidden="true" className={`size-[14px] shrink-0 rounded-full border ${selected ? 'border-purple bg-purple' : 'border-[#a59ab8]'}`} />
        </label>
      })}
    </fieldset>}
    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5"><p className="text-xs text-muted">{value ? `選択中：${value}` : '候補を1つ選んでください。'}</p><button disabled={!value} className={primary} type="submit">回答を確認 →</button></div>
    {checked && <div role="status" className="mt-3 rounded-lg bg-tip p-3 text-sm"><strong className={valid ? 'text-[#176749]' : 'text-purple'}>{valid ? '正解です！' : '不正解です。'}</strong><p className="mt-1 text-muted">{syntax ? 'foreach (var n in numbers) のように、in で変数とコレクションをつなぎます。' : '正解は A。readonly フィールドには宣言時かコンストラクター内で代入できます。'}</p></div>}
  </form>
}

const starter = `using System;

public static class Solution
{
    public static int SumEven(int[] numbers)
    {
       // TODO: 配列の偶数だけを合計する
        return 0;
    }
}`
const candidate = (condition: string) => starter.replace(/ {7}\/\/ TODO:[^\n]*\n        return 0;/, `        int sum = 0;
        foreach (int n in numbers)
        {
            if (${condition}) sum += n;
        }
        return sum;`)
const samples = [{ name: '初期コード', code: starter }, ...['n % 2 == 0', 'n % 2 != 0'].map(name => ({ name, code: candidate(name) }))]
const cases = [[1, 2, 3, 4, 6], [], [1, 3, 5], [-4, -3, 0, 2]]

function Coding() {
  const [code, setCode] = useState(starter)
  const [result, setResult] = useState<{ submitted: boolean; tests: { input: number[]; expected: number; actual: number }[] } | null>(null)
  const [unsupported, setUnsupported] = useState(false)
  const normalize = (text: string) => text.replace(/\/\/[^\n]*|\s/g, '')
  function run(submitted: boolean) {
    const index = samples.findIndex(sample => normalize(sample.code) === normalize(code))
    if (index < 0) { setResult(null); setUnsupported(true); return }
    setUnsupported(false)
    setResult({ submitted, tests: cases.map(input => ({ input, expected: input.filter(n => n % 2 === 0).reduce((sum, n) => sum + n, 0), actual: index === 0 ? 0 : input.filter(n => index === 1 ? n % 2 === 0 : n % 2 !== 0).reduce((sum, n) => sum + n, 0) })) })
  }
  const matches = samples.find(sample => sample.code === code)
  const passed = result?.tests.filter(test => test.expected === test.actual).length ?? 0
  return <section className={`${panel} min-w-0 overflow-hidden`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-soft p-[15px] font-mono text-sm"><span><span className={`${chip} mr-2`}>C#</span>Solution.cs</span><span className="text-xs tracking-wider text-muted">.NET 8 &nbsp;/&nbsp; C# 12</span></div>
    <div className="relative max-h-[330px] min-h-[272px] overflow-auto bg-paper px-4 py-4 focus-within:ring-2 focus-within:ring-inset focus-within:ring-purple">
      <div className="relative min-w-[470px] font-code text-sm leading-6">
        <div aria-hidden="true" className="pointer-events-none">
          {code.split('\n').map((line, i) => <div key={i} className={`flex min-h-6 whitespace-pre ${i === 6 && code === starter ? 'bg-lavender' : ''}`}><span className="w-9 shrink-0 p-0.5 pl-1.5 font-mono text-xs leading-5 text-muted">{pad(i + 1)}</span><span>{line.trimStart().startsWith('//') ? <span className="text-[#176749]">{line}</span> : line.split(/\b(using|public|static|class|int|return|foreach|in|if)\b/).map((part, j) => j % 2 ? <span className="text-purple" key={j}>{part}</span> : part)}</span></div>)}
        </div>
        <textarea aria-label="C# ソースコード" wrap="off" spellCheck={false} value={code} onChange={event => { setCode(event.target.value); setResult(null); setUnsupported(false) }} className="absolute inset-y-0 left-9 w-[calc(100%-36px)] resize-none overflow-hidden bg-transparent text-transparent caret-ink outline-none selection:bg-[#9564e844]" />
      </div>
    </div>
    <div className="border-y border-line px-3.5 py-1.5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted"><strong>テスト用の候補：</strong>{samples.map(sample => <button key={sample.name} type="button" aria-pressed={matches?.name === sample.name} className="inline-flex min-h-11 items-center" onClick={() => { setCode(sample.code); setResult(null); setUnsupported(false) }}><span className={chip}>{sample.name}</span></button>)}<span className="text-purple">{matches?.name ?? 'カスタムコード'}</span></div>
      <div className="flex flex-wrap items-center justify-between gap-2 py-2"><span className="text-xs text-muted"><span className="mr-2 text-[#176749]" aria-hidden="true">●</span>{result ? `${passed} / ${result.tests.length} 件成功` : unsupported ? 'プレビュー対象外' : '実行待ち'}</span><div className="flex gap-2"><button type="button" className={`${secondary} bg-lavender text-purple`} onClick={() => run(false)}>▷ 実行</button><button type="button" className={primary} onClick={() => run(true)}>提出 →</button></div></div>
    </div>
    <div aria-live="polite" className="bg-paper p-4">
      <p className={eyebrow}>OUTPUT &nbsp;/&nbsp; 実行結果</p>
      <p className="mt-1 text-[13px] text-muted">{unsupported ? 'このプレビューは用意された候補のみテストできます。任意のC#コードのコンパイルには対応していません。' : result ? `${result.submitted ? '提出結果' : 'テスト結果'}：${passed} / ${result.tests.length} 件成功（ブラウザ内のサンプルテスト）` : '「実行」を押すと、ここにテスト結果が表示されます。'}</p>
      {result && <ul className="mt-2 grid gap-1 text-sm">{result.tests.map((test, i) => <li key={i}>[{test.input.join(', ')}]：{test.actual}（期待値 {test.expected}）— {test.actual === test.expected ? '成功' : '失敗'}</li>)}</ul>}
    </div>
  </section>
}

function Practice({ mode, done, complete }: { mode: Mode; done: boolean; complete: (value: boolean) => void }) {
  return <>
    <PageTitle kind="practice" number={mode.n} label={mode.id === 'cards' ? mode.en : mode.id === 'quiz' ? 'VOCABULARY' : mode.id === 'syntax' ? 'SYNTAX DRILL' : mode.label} title={mode.title} description={mode.intro}>
      <div className={`${panel} hidden shrink-0 items-center gap-3 px-3.5 py-3.5 sm:flex`}><span aria-hidden="true" className="font-mono text-xl text-purple">{mode.icon}</span><div><p className="font-mono text-[10px] tracking-wider text-muted">STUDY MODE</p><p className="mt-0.5 text-[13px] font-bold">{mode.study}</p></div></div>
    </PageTitle>
    <div className={`grid items-start gap-6 ${mode.id === 'coding' ? 'lg:grid-cols-[minmax(0,1fr)_326px]' : 'lg:grid-cols-[minmax(0,1fr)_300px]'}`}>
      {mode.id === 'coding' ? <Coding /> : <section className={`${panel} min-w-0 p-5 sm:p-6`}>
        <div className="flex items-center justify-between gap-3"><p className={eyebrow}>{mode.label}</p><p className="whitespace-pre font-mono text-xs tracking-wide text-muted">{questionTag(mode)}</p></div>
        <div className="mt-4 h-[3px] rounded-full bg-line" role="progressbar" aria-label="学習セッションの進捗" aria-valuemin={0} aria-valuemax={mode.total} aria-valuenow={mode.index}><div className="h-full rounded-full bg-purple" style={{ width: `${mode.index / mode.total * 100}%` }} /></div>
        {mode.id === 'cards' ? <Flashcard onComplete={complete} /> : <Quiz mode={mode} onComplete={complete} />}
      </section>}
      <Sidebar mode={mode} done={done} />
    </div>
  </>
}

export default function App() {
  const [path, setPath] = useState('')
  const [completed, setCompleted] = useState<Partial<Record<ModeId, boolean>>>({})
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
  const [, slug, section] = path.split('/')
  const mode = modes.find(item => item.id === slug)
  const practice = mode && section === 'practice'
  return <div className="flex min-h-dvh flex-col bg-workspace text-ink">
    <Header mode={mode} />
    <main key={path} className={`${wrap} flex flex-1 flex-col gap-7 pb-9 ${practice ? 'pt-[37px]' : mode ? 'pt-[32px]' : 'pt-[46px]'}`}>
      {mode ? practice ? <Practice mode={mode} done={!!completed[mode.id]} complete={value => { if (value) setCompleted(current => ({ ...current, [mode.id]: true })) }} /> : <QuestionList mode={mode} /> : <Home />}
    </main>
    <footer className="border-t border-line"><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-[17px] text-xs text-muted`}><span className="font-mono tracking-[1.4px]">C# STUDIO &nbsp;/&nbsp; PRACTICE WORKSPACE</span><span>C# の基礎を、ひとつずつ。</span></div></footer>
  </div>
}
