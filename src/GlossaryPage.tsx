import { useMemo, useState } from 'react'
import { glossary } from './data/types'

const panel = 'rounded-[15px] border border-line bg-white'
const chip = 'inline-flex items-center rounded-md bg-lavender px-2.5 py-1 font-mono text-xs text-purple'
const eyebrow = 'font-mono text-xs tracking-[1.4px] text-purple'

export default function GlossaryPage() {
  const [query, setQuery] = useState('')
  const entries = useMemo(() => {
    const search = query.trim().toLocaleLowerCase()
    return glossary
      .filter((entry) =>
        [
          entry.term,
          entry.japanese,
          entry.category,
          entry.definition,
          entry.details,
        ]
          .join(' ')
          .toLocaleLowerCase()
          .includes(search),
      )
      .sort((left, right) =>
        left.term.localeCompare(right.term, 'en', {
          sensitivity: 'base',
          numeric: true,
        }),
      )
  }, [query])

  return <>
    <nav aria-label="パンくずリスト" className="flex items-center gap-3 text-sm text-muted">
      <a href="#/" className="inline-flex min-h-11 items-center font-bold text-purple hover:underline">← ホーム</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">用語集</span>
    </nav>
    <section className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className={eyebrow}>GLOSSARY / 用語集</p>
        <h1 data-page-title tabIndex={-1} className="mt-2 text-[32px] font-bold leading-[1.25] tracking-[-0.035em] md:text-[42px]">C# 用語集</h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">C# と .NET の基本用語を、意味・使い方・例で確認できます。</p>
      </div>
      <label className="grid w-full max-w-md gap-2 text-sm font-bold">
        用語を検索
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="例: Assembly、名前空間"
          className="min-h-11 rounded-lg border border-line bg-white px-3 font-normal outline-offset-2 focus:border-purple"
        />
      </label>
    </section>
    <section aria-labelledby="glossary-list-title">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="glossary-list-title" className="text-xl font-bold">用語一覧</h2>
        <p role="status" aria-live="polite" className="text-[13px] text-muted">{entries.length} / {glossary.length}語（アルファベット順）</p>
      </div>
      {entries.length > 0
        ? <div className="grid gap-3">
          {entries.map((entry) => <details key={entry.id} className={`${panel} overflow-hidden`}>
            <summary className="flex min-h-14 cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-3 hover:bg-tip">
              <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-lg font-bold text-purple">{entry.term}</span>
                <span className="text-sm text-muted">{entry.japanese}</span>
              </span>
              <span className={chip}>{entry.category}</span>
            </summary>
            <div className="grid gap-3 border-t border-line p-5">
              <p>{entry.definition}</p>
              <p className="text-sm leading-relaxed text-muted">{entry.details}</p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-line bg-tip p-3 font-mono text-xs leading-relaxed"><code>{entry.example}</code></pre>
            </div>
          </details>)}
        </div>
        : <p className={`${panel} p-6 text-sm text-muted`}>一致する用語はありません。別の語で検索してください。</p>}
    </section>
  </>
}
