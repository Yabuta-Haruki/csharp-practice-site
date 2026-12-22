(()=>{"use strict";module.exports=["[project]/code_new/app/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$src$2f$App$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/code_new/src/App.tsx [app-ssr] (ecmascript)");
"use client";
;
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$src$2f$App$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
}),"[project]/code_new/src/App.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/code_new/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/code_new/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const modes = [
    {
        id: 'cards',
        n: '01',
        name: 'カード',
        en: 'FLASHCARDS',
        label: 'ACTIVE RECALL',
        title: 'フラッシュカード',
        desc: 'カードをめくって、C#の用語や型を復習する。',
        intro: '用語の意味を思い出してから、カードをめくって答え合わせ。',
        icon: '◇',
        study: '用語を思い出す',
        question: 'List<T>',
        prompt: 'どんなときに使う型？',
        index: 3,
        total: 12,
        topic: 'コレクション',
        tip: '型引数に注目',
        hint: '<T> の部分には要素の型が入ります。List<int> なら整数を格納できます。'
    },
    {
        id: 'quiz',
        n: '02',
        name: '四択',
        en: 'MULTIPLE CHOICE',
        label: 'MULTIPLE CHOICE',
        title: '語彙クイズ',
        desc: '4つの選択肢から、正しい説明を選ぶ。',
        intro: '4つの選択肢から、C#の用語に合う説明を選ぼう。',
        icon: '◈',
        study: '意味を選ぶ',
        question: 'readonly の説明として正しいのは？',
        prompt: '正しいものを1つ選択してください。',
        index: 4,
        total: 10,
        topic: '修飾子と型',
        tip: '定数との違い',
        hint: 'readonly フィールドと const 定数では、値を決めるタイミングが異なります。'
    },
    {
        id: 'syntax',
        n: '03',
        name: '穴埋め',
        en: 'FILL IN THE BLANK',
        label: 'FILL IN THE BLANK',
        title: '言語要素の穴埋め',
        desc: 'コードの空欄を埋めて、C#の構文を身につける。',
        intro: 'コードの空欄を埋めて、C#の構文を身につけよう。',
        icon: '［ ］',
        study: '構文を補う',
        question: 'foreach 文を完成させよう',
        prompt: 'コレクションを反復処理するために、空欄に入るキーワードを答えてください。',
        index: 2,
        total: 8,
        topic: 'ループと分岐',
        tip: 'foreach のヒント',
        hint: '要素を表す変数とコレクションの間をつなぐキーワードを思い出しましょう。'
    },
    {
        id: 'coding',
        n: '04',
        name: 'コーディング',
        en: 'CODING',
        label: 'CODING LAB',
        title: 'コーディング演習',
        desc: '問題を読み、C#で解答を書く。',
        intro: '問題を読み、ブラウザ上のエディタでC#コードを書いてみよう。',
        icon: '>_',
        study: 'コードを書く',
        question: '偶数の合計',
        prompt: '整数配列 numbers を受け取り、偶数だけを合計して返す SumEven メソッドを完成させてください。',
        index: 1,
        total: 1,
        topic: '初級',
        tip: '',
        hint: ''
    }
];
const panel = 'rounded-[15px] border border-line bg-white';
const wrap = 'mx-auto w-full max-w-[1536px] px-5 sm:px-8 lg:px-14';
const primary = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-purple px-4 text-sm font-bold text-white hover:bg-[#4e2995] disabled:cursor-not-allowed disabled:bg-[#efedf8] disabled:text-muted';
const secondary = 'inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-soft px-4 text-sm font-bold hover:bg-lavender disabled:cursor-not-allowed disabled:text-muted';
const chip = 'inline-flex items-center rounded-md bg-lavender px-2.5 py-1 font-mono text-xs text-purple';
const eyebrow = 'font-mono text-xs tracking-[1.4px] text-purple';
const pad = (n)=>String(n).padStart(2, '0');
const listLink = (mode)=>`#/${mode.id}`;
const practiceLink = (mode)=>`${listLink(mode)}/practice`;
const questionTag = (mode)=>mode.id === 'coding' ? 'CHALLENGE 01' : `QUESTION  ${pad(mode.index)} / ${pad(mode.total)}`;
function Header({ mode }) {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const trigger = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const close = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const region = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        close.current?.focus();
        const escape = (event)=>{
            if (event.key === 'Escape') {
                setOpen(false);
                trigger.current?.focus();
            }
        };
        const outside = (event)=>{
            if (event.target instanceof Node && !region.current?.contains(event.target)) setOpen(false);
        };
        window.addEventListener('keydown', escape);
        window.addEventListener('pointerdown', outside);
        return ()=>{
            window.removeEventListener('keydown', escape);
            window.removeEventListener('pointerdown', outside);
        };
    }, [
        open
    ]);
    const links = [
        {
            id: 'home',
            n: '00',
            name: 'ホーム',
            href: '#/'
        },
        ...modes.map((item)=>({
                ...item,
                href: listLink(item)
            }))
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "relative z-20 border-b border-line",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${wrap} flex min-h-[71px] items-center justify-between gap-3 max-lg:pl-[58px]`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#/",
                        className: "inline-flex min-h-11 shrink-0 items-center gap-3 font-brand text-lg font-bold",
                        "aria-label": "C# Studio ホーム",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grid size-[42px] place-items-center rounded-[9px] bg-purple text-white",
                                children: "C#"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            " C# Studio"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "学習モード",
                        className: "hidden items-center gap-1 md:flex",
                        children: links.map((item)=>{
                            const current = (mode?.id ?? 'home') === item.id;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: item.href,
                                "aria-current": current ? 'location' : undefined,
                                className: `inline-flex min-h-11 items-center rounded-lg px-3 text-xs whitespace-nowrap hover:bg-lavender ${current ? 'font-bold text-purple' : 'text-muted'}`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: current ? 'rounded-lg bg-lavender px-2 py-1.5' : '',
                                    children: item.id === 'home' ? item.name : `${item.n}  ${item.name}`
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 52,
                                    columnNumber: 262
                                }, this)
                            }, item.id, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 52,
                                columnNumber: 20
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden rounded-lg bg-soft px-3 py-1.5 text-xs text-muted sm:block",
                        children: "C# / 基礎コース"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: region,
                className: "absolute top-[13px] left-1 lg:left-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: trigger,
                        type: "button",
                        "aria-label": "学習メニューを開く",
                        "aria-expanded": open,
                        "aria-controls": open ? 'study-menu' : undefined,
                        onClick: ()=>setOpen(!open),
                        className: "grid size-11 place-items-center rounded-lg border border-line bg-lavender text-purple",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            className: "grid gap-[3px]",
                            children: [
                                0,
                                1,
                                2
                            ].map((line)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-[2px] w-4 rounded-full bg-current"
                                }, line, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 59,
                                    columnNumber: 86
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this),
                    open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "study-menu",
                        className: `${panel} absolute top-0 left-0 w-[min(312px,calc(100vw-16px))] origin-top-left animate-menu p-3 shadow-[0_9px_24px_#211a3629]`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-2 flex items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        ref: close,
                                        "aria-label": "メニューを閉じる",
                                        onClick: ()=>{
                                            setOpen(false);
                                            trigger.current?.focus();
                                        },
                                        className: "size-11 rounded-md text-2xl text-purple hover:bg-lavender",
                                        children: "×"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 62,
                                        columnNumber: 57
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-lg font-bold",
                                        children: "学習メニュー"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 62,
                                        columnNumber: 240
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "学習メニュー",
                                className: "grid gap-1",
                                children: links.map((item)=>{
                                    const current = (mode?.id ?? 'home') === item.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: item.href,
                                        onClick: ()=>{
                                            setOpen(false);
                                            trigger.current?.focus();
                                        },
                                        "aria-current": current ? 'location' : undefined,
                                        className: `flex min-h-11 items-center gap-3 rounded-lg px-2.5 text-sm hover:bg-lavender ${current ? 'bg-lavender font-bold text-purple' : 'bg-[#f6f2fd]'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs text-purple",
                                                children: item.n
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 66,
                                                columnNumber: 322
                                            }, this),
                                            item.name,
                                            current && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ml-auto rounded bg-white px-2 py-1 text-xs",
                                                children: "現在"
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 66,
                                                columnNumber: 408
                                            }, this)
                                        ]
                                    }, item.id, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 66,
                                        columnNumber: 22
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 61,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
function PageTitle({ number, label, title, description, kind, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "flex items-center justify-between gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex items-center gap-2.5 ${eyebrow}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: kind === 'list' ? 'px-2.5 py-1.5' : 'rounded-lg bg-purple px-3 py-1.5 text-white',
                                children: number
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 78,
                                columnNumber: 63
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: label
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 78,
                                columnNumber: 178
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 78,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        "data-page-title": true,
                        tabIndex: -1,
                        className: `mt-2 font-bold leading-[1.25] tracking-[-0.035em] ${kind === 'list' ? 'text-[32px] md:text-[42px]' : 'text-[34px] md:text-[48px]'}`,
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 79,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2.5 text-[15px] leading-relaxed text-muted",
                        children: description
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 80,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 77,
                columnNumber: 5
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 76,
        columnNumber: 10
    }, this);
}
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageTitle, {
                kind: "home",
                number: "C#",
                label: "PRACTICE HOME",
                title: "学習モードを選ぶ",
                description: "4つの学習モードから、取り組みたい形式を選びましょう。"
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 88,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "modes-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4 flex items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "modes-title",
                                className: "text-xl font-bold",
                                children: "学習モード"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 90,
                                columnNumber: 69
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] text-muted",
                                children: "4つのモード"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 90,
                                columnNumber: 130
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 90,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-x-5 gap-y-4 md:grid-cols-2",
                        children: modes.map((mode)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: listLink(mode),
                                className: `${panel} min-h-[192px] p-5 hover:border-purple hover:bg-[#fdfbff]`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: chip,
                                                children: mode.n
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 93,
                                                columnNumber: 68
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-xs text-muted",
                                                children: mode.en
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 93,
                                                columnNumber: 106
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 93,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "mt-2 text-2xl font-bold",
                                        children: mode.name
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 94,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-0.5 text-sm text-muted",
                                        children: mode.desc
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 94,
                                        columnNumber: 67
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mt-4 flex items-center justify-between text-[13px] font-bold text-purple",
                                        children: [
                                            "問題一覧を見る ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                children: "→"
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 95,
                                                columnNumber: 110
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 95,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, mode.id, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 92,
                                columnNumber: 28
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 91,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 89,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 87,
        columnNumber: 10
    }, this);
}
function QuestionList({ mode }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                "aria-label": "パンくずリスト",
                className: "flex items-center gap-3 text-sm text-muted",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#/",
                        className: "inline-flex min-h-11 items-center font-bold text-purple hover:underline",
                        children: "← ホーム"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 104,
                        columnNumber: 86
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        children: "/"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 104,
                        columnNumber: 192
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-current": "page",
                        children: mode.name
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 104,
                        columnNumber: 225
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 104,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageTitle, {
                kind: "list",
                number: mode.n,
                label: mode.en,
                title: `${mode.name}の問題を選ぶ`,
                description: mode.desc
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 105,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-labelledby": "questions-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4 flex items-center justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "questions-title",
                                className: "text-xl font-bold",
                                children: "問題一覧"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 107,
                                columnNumber: 69
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] text-muted",
                                children: "選択できる問題：1件"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 107,
                                columnNumber: 133
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 107,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                        className: `${panel} flex flex-wrap items-center justify-between gap-5 p-6`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: chip,
                                                children: questionTag(mode)
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 109,
                                                columnNumber: 87
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[13px] text-muted",
                                                children: mode.topic
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 109,
                                                columnNumber: 136
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 109,
                                        columnNumber: 34
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: `mt-2 text-[26px] leading-tight ${mode.id === 'cards' ? 'font-mono' : 'font-bold'}`,
                                        children: mode.question
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 110,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2.5 text-[15px] text-muted",
                                        children: mode.prompt
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 110,
                                        columnNumber: 131
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 109,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: practiceLink(mode),
                                className: primary,
                                children: [
                                    "この問題を始める ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: "ml-2",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 111,
                                        columnNumber: 67
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 111,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 108,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 106,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 103,
        columnNumber: 10
    }, this);
}
function Sidebar({ mode, done }) {
    const completed = mode.index - 1 + Number(done);
    if (mode.id === 'coding') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "grid content-start gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: `${panel} p-[18px]`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: eyebrow,
                                children: "CHALLENGE 01"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 121,
                                columnNumber: 64
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rounded bg-[#dff4e9] px-2 py-1 text-xs font-bold text-[#176749]",
                                children: "初級"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 121,
                                columnNumber: 109
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 121,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mt-2 text-[23px] font-bold",
                        children: mode.question
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 122,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-[13px] leading-relaxed text-muted",
                        children: mode.prompt
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 122,
                        columnNumber: 70
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "mt-3 border-t border-line pt-2 text-sm font-bold",
                        children: "条件"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 123,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-2 list-inside list-disc text-xs leading-relaxed text-muted",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "配列の長さは 0〜100"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 124,
                                columnNumber: 85
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "要素は −1,000〜1,000 の整数"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 124,
                                columnNumber: 106
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: "偶数がなければ 0 を返す"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 124,
                                columnNumber: 135
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 124,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 120,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-[15px] border border-line bg-tip p-[18px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: eyebrow,
                        children: "EXAMPLE"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 126,
                        columnNumber: 76
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 grid gap-1 rounded-lg border border-line bg-paper p-2.5 font-mono text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "入力 [1, 2, 3, 4, 6]"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 126,
                                columnNumber: 208
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-bold text-[#176749]",
                                children: "出力 12"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 126,
                                columnNumber: 233
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 126,
                        columnNumber: 112
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 font-mono text-xs text-muted",
                        children: "2 + 4 + 6 = 12"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 126,
                        columnNumber: 288
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 126,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 119,
        columnNumber: 36
    }, this);
    const unit = mode.id === 'cards' ? '枚' : '問';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "grid content-start gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: `${panel} p-[18px]`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: eyebrow,
                        children: "SESSION"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 132,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mt-3 border-b border-line pb-3 text-lg font-bold",
                        children: mode.topic
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 132,
                        columnNumber: 41
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        className: "mt-3 grid gap-3 text-xs",
                        children: [
                            [
                                '全体',
                                mode.total
                            ],
                            [
                                '完了済み',
                                completed
                            ],
                            [
                                done ? '残り' : '残り（この問題を含む）',
                                mode.total - completed
                            ]
                        ].map(([label, value], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "text-muted",
                                        children: label
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 134,
                                        columnNumber: 190
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: `font-bold ${i === 1 ? 'text-[#176749]' : ''}`,
                                        children: [
                                            value,
                                            unit
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 134,
                                        columnNumber: 229
                                    }, this)
                                ]
                            }, label, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 134,
                                columnNumber: 134
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 133,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 131,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "rounded-[15px] border border-line bg-tip p-[18px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: eyebrow,
                        children: "QUICK TIP"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 137,
                        columnNumber: 76
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mt-2 text-base font-bold",
                        children: mode.tip
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 137,
                        columnNumber: 112
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-[13px] leading-relaxed text-muted",
                        children: mode.hint
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 137,
                        columnNumber: 168
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 137,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 130,
        columnNumber: 10
    }, this);
}
function Flashcard({ onComplete }) {
    const [back, setBack] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [animating, setAnimating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [explain, setExplain] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [rating, setRating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const timers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>()=>timers.current.forEach(window.clearTimeout), []);
    function flip() {
        if (animating) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setBack(!back);
            return;
        }
        setAnimating(true);
        timers.current = [
            window.setTimeout(()=>setBack(!back), 140),
            window.setTimeout(()=>setAnimating(false), 330)
        ];
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-pressed": back,
                "aria-label": back ? 'カードの表に戻す' : 'カードを裏返す',
                onClick: flip,
                className: `mt-[18px] flex min-h-[294px] w-full flex-col rounded-xl border border-[#d9ccef] p-5 text-ink ${back ? 'bg-[#f1ebfc]' : 'bg-paper'} ${animating ? 'animate-flip' : ''}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex w-full flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.6px] text-muted",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: chip,
                                children: back ? 'BACK SIDE' : 'FRONT SIDE'
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 156,
                                columnNumber: 132
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-purple",
                                children: back ? 'クリックで表に戻る' : 'クリックで裏返す'
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 156,
                                columnNumber: 197
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "COLLECTIONS  /  03"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 156,
                                columnNumber: 275
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 156,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mt-[29px] grid w-full justify-items-center gap-3 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `leading-tight tracking-[-0.04em] text-purple ${back ? 'text-[28px] font-bold sm:text-[34px]' : 'font-mono text-[48px] sm:text-[57px]'}`,
                                children: back ? '順序付きの可変長リスト' : 'List<T>'
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 158,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-base font-bold",
                                children: back ? '要素の追加・削除ができ、T で要素の型を指定します。' : 'どんなときに使う型？'
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 159,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[13px] text-muted",
                                children: back ? '例：List<int> は整数のリスト' : '追加・削除・型の3点を思い出してみよう。'
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 160,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 157,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 155,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-[18px] flex flex-wrap justify-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: true,
                        className: secondary,
                        children: "← 前のカード"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 164,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-expanded": explain,
                        onClick: ()=>setExplain(!explain),
                        className: primary,
                        children: "解説"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 164,
                        columnNumber: 76
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: true,
                        className: secondary,
                        children: "次のカード →"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 164,
                        columnNumber: 190
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 163,
                columnNumber: 5
            }, this),
            explain && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4 rounded-xl border border-line bg-tip p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "font-bold",
                        children: "List<T> の解説"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 167,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-muted",
                        children: "順序を保ちながら要素を追加・削除できるコレクションです。T に要素の型を指定します。"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 167,
                        columnNumber: 55
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 flex flex-wrap gap-2",
                        children: [
                            '正解だった',
                            '不正解だった'
                        ].map((label)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                "aria-pressed": rating === label,
                                onClick: ()=>{
                                    setRating(label);
                                    onComplete(true);
                                },
                                className: rating === label ? primary : secondary,
                                children: label
                            }, label, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 168,
                                columnNumber: 84
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 168,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "status",
                        className: "mt-2 text-sm text-muted",
                        children: rating ? `自己評価：${rating}` : ''
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 169,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 166,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 154,
        columnNumber: 10
    }, this);
}
const options = [
    '値は、宣言時またはコンストラクター内で代入できる。',
    '変数の型は、実行時まで決まらない。',
    '同じクラスからでもフィールドの値を読み取れない。',
    '値は、コンパイル時に確定した定数でなければならない。'
];
function Quiz({ mode, onComplete }) {
    const syntax = mode.id === 'syntax';
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(syntax ? '' : 'A');
    const [checked, setChecked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const valid = value === (syntax ? 'in' : 'A');
    function select(next) {
        setValue(next);
        setChecked(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: "mt-3.5",
        onSubmit: (event)=>{
            event.preventDefault();
            setChecked(true);
            onComplete(valid);
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-[26px] font-bold leading-tight",
                children: mode.question
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 188,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 text-sm text-muted",
                children: mode.prompt
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 188,
                columnNumber: 77
            }, this),
            syntax ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 overflow-hidden rounded-[10px] border border-line bg-paper",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between bg-soft px-3 py-3 font-mono text-xs",
                                children: [
                                    "Loop.cs ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-purple",
                                        children: "C#"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 191,
                                        columnNumber: 91
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 191,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                className: "overflow-auto p-3.5 font-code text-sm leading-[23px]",
                                children: [
                                    'int[] numbers = { 1, 2, 3 };',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            "foreach (var n ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-purple",
                                                children: value || '[____]'
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 192,
                                                columnNumber: 130
                                            }, this),
                                            " numbers)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 192,
                                        columnNumber: 113
                                    }, this),
                                    '{',
                                    '    Console.WriteLine(n);',
                                    '}'
                                ].map((line, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "block",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": "true",
                                                className: "mr-4 font-mono text-xs text-muted",
                                                children: pad(i + 1)
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 192,
                                                columnNumber: 288
                                            }, this),
                                            line
                                        ]
                                    }, i, true, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 192,
                                        columnNumber: 256
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 192,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 190,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                        className: "mt-3.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                                className: "mb-1.5 text-xs font-bold",
                                children: "キーワード"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 194,
                                columnNumber: 36
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#a489cf] px-3 py-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[13px] text-muted",
                                        children: value || 'キーワードを選択'
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 195,
                                        columnNumber: 121
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-1.5",
                                        children: [
                                            'of',
                                            'in',
                                            'as'
                                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "inline-flex min-h-11 cursor-pointer items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        className: "peer sr-only",
                                                        type: "radio",
                                                        name: "keyword",
                                                        value: item,
                                                        checked: value === item,
                                                        onChange: ()=>select(item)
                                                    }, void 0, false, {
                                                        fileName: "[project]/code_new/src/App.tsx",
                                                        lineNumber: 196,
                                                        columnNumber: 152
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `${chip} peer-checked:bg-purple peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-purple peer-focus-visible:ring-offset-2`,
                                                        children: item
                                                    }, void 0, false, {
                                                        fileName: "[project]/code_new/src/App.tsx",
                                                        lineNumber: 196,
                                                        columnNumber: 282
                                                    }, this)
                                                ]
                                            }, item, true, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 196,
                                                columnNumber: 73
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 196,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 195,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 194,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 189,
                columnNumber: 15
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                className: "mt-3.5 grid gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                        className: "sr-only",
                        children: "選択肢"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 199,
                        columnNumber: 51
                    }, this),
                    options.map((option, i)=>{
                        const letter = 'ABCD'[i];
                        const selected = value === letter;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: `flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-1.5 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-purple ${selected ? 'border-[#9564e8] bg-lavender' : 'border-line bg-paper hover:bg-tip'}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "sr-only",
                                    type: "radio",
                                    name: "answer",
                                    value: letter,
                                    checked: selected,
                                    onChange: ()=>select(letter)
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 204,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `grid size-7 shrink-0 place-items-center rounded-md font-mono text-xs ${selected ? 'bg-purple text-white' : 'bg-soft text-muted'}`,
                                    children: letter
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 204,
                                    columnNumber: 133
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "flex-1",
                                    children: option
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 204,
                                    columnNumber: 297
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: `size-[14px] shrink-0 rounded-full border ${selected ? 'border-purple bg-purple' : 'border-[#a59ab8]'}`
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 204,
                                    columnNumber: 337
                                }, this)
                            ]
                        }, letter, true, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 203,
                            columnNumber: 16
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 199,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted",
                        children: value ? `選択中：${value}` : '候補を1つ選んでください。'
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 208,
                        columnNumber: 107
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: !value,
                        className: primary,
                        type: "submit",
                        children: "回答を確認 →"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 208,
                        columnNumber: 187
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 208,
                columnNumber: 5
            }, this),
            checked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "status",
                className: "mt-3 rounded-lg bg-tip p-3 text-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        className: valid ? 'text-[#176749]' : 'text-purple',
                        children: valid ? '正解です！' : '不正解です。'
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 209,
                        columnNumber: 83
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-muted",
                        children: syntax ? 'foreach (var n in numbers) のように、in で変数とコレクションをつなぎます。' : '正解は A。readonly フィールドには宣言時かコンストラクター内で代入できます。'
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 209,
                        columnNumber: 181
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 209,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 187,
        columnNumber: 10
    }, this);
}
const starter = `using System;

public static class Solution
{
    public static int SumEven(int[] numbers)
    {
       // TODO: 配列の偶数だけを合計する
        return 0;
    }
}`;
const candidate = (condition)=>starter.replace(/ {7}\/\/ TODO:[^\n]*\n        return 0;/, `        int sum = 0;
        foreach (int n in numbers)
        {
            if (${condition}) sum += n;
        }
        return sum;`);
const samples = [
    {
        name: '初期コード',
        code: starter
    },
    ...[
        'n % 2 == 0',
        'n % 2 != 0'
    ].map((name)=>({
            name,
            code: candidate(name)
        }))
];
const cases = [
    [
        1,
        2,
        3,
        4,
        6
    ],
    [],
    [
        1,
        3,
        5
    ],
    [
        -4,
        -3,
        0,
        2
    ]
];
function Coding() {
    const [code, setCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(starter);
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [unsupported, setUnsupported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const normalize = (text)=>text.replace(/\/\/[^\n]*|\s/g, '');
    function run(submitted) {
        const index = samples.findIndex((sample)=>normalize(sample.code) === normalize(code));
        if (index < 0) {
            setResult(null);
            setUnsupported(true);
            return;
        }
        setUnsupported(false);
        setResult({
            submitted,
            tests: cases.map((input)=>({
                    input,
                    expected: input.filter((n)=>n % 2 === 0).reduce((sum, n)=>sum + n, 0),
                    actual: index === 0 ? 0 : input.filter((n)=>index === 1 ? n % 2 === 0 : n % 2 !== 0).reduce((sum, n)=>sum + n, 0)
                }))
        });
    }
    const matches = samples.find((sample)=>sample.code === code);
    const passed = result?.tests.filter((test)=>test.expected === test.actual).length ?? 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: `${panel} min-w-0 overflow-hidden`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-2 border-b border-line bg-soft p-[15px] font-mono text-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: `${chip} mr-2`,
                                children: "C#"
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 246,
                                columnNumber: 134
                            }, this),
                            "Solution.cs"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 246,
                        columnNumber: 128
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs tracking-wider text-muted",
                        children: ".NET 8  /  C# 12"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 246,
                        columnNumber: 194
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 246,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative max-h-[330px] min-h-[272px] overflow-auto bg-paper px-4 py-4 focus-within:ring-2 focus-within:ring-inset focus-within:ring-purple",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative min-w-[470px] font-code text-sm leading-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            "aria-hidden": "true",
                            className: "pointer-events-none",
                            children: code.split('\n').map((line, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex min-h-6 whitespace-pre ${i === 6 && code === starter ? 'bg-lavender' : ''}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-9 shrink-0 p-0.5 pl-1.5 font-mono text-xs leading-5 text-muted",
                                            children: pad(i + 1)
                                        }, void 0, false, {
                                            fileName: "[project]/code_new/src/App.tsx",
                                            lineNumber: 250,
                                            columnNumber: 153
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: line.trimStart().startsWith('//') ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#176749]",
                                                children: line
                                            }, void 0, false, {
                                                fileName: "[project]/code_new/src/App.tsx",
                                                lineNumber: 250,
                                                columnNumber: 298
                                            }, this) : line.split(/\b(using|public|static|class|int|return|foreach|in|if)\b/).map((part, j)=>j % 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-purple",
                                                    children: part
                                                }, j, false, {
                                                    fileName: "[project]/code_new/src/App.tsx",
                                                    lineNumber: 250,
                                                    columnNumber: 443
                                                }, this) : part)
                                        }, void 0, false, {
                                            fileName: "[project]/code_new/src/App.tsx",
                                            lineNumber: 250,
                                            columnNumber: 255
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 250,
                                    columnNumber: 46
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 249,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            "aria-label": "C# ソースコード",
                            wrap: "off",
                            spellCheck: false,
                            value: code,
                            onChange: (event)=>{
                                setCode(event.target.value);
                                setResult(null);
                                setUnsupported(false);
                            },
                            className: "absolute inset-y-0 left-9 w-[calc(100%-36px)] resize-none overflow-hidden bg-transparent text-transparent caret-ink outline-none selection:bg-[#9564e844]"
                        }, void 0, false, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 252,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/code_new/src/App.tsx",
                    lineNumber: 248,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 247,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-y border-line px-3.5 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2 text-xs text-muted",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "テスト用の候補："
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 256,
                                columnNumber: 77
                            }, this),
                            samples.map((sample)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-pressed": matches?.name === sample.name,
                                    className: "inline-flex min-h-11 items-center",
                                    onClick: ()=>{
                                        setCode(sample.code);
                                        setResult(null);
                                        setUnsupported(false);
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: chip,
                                        children: sample.name
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 256,
                                        columnNumber: 337
                                    }, this)
                                }, sample.name, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 256,
                                    columnNumber: 125
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-purple",
                                children: matches?.name ?? 'カスタムコード'
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 256,
                                columnNumber: 391
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 256,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-between gap-2 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs text-muted",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mr-2 text-[#176749]",
                                        "aria-hidden": "true",
                                        children: "●"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 257,
                                        columnNumber: 116
                                    }, this),
                                    result ? `${passed} / ${result.tests.length} 件成功` : unsupported ? 'プレビュー対象外' : '実行待ち'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 257,
                                columnNumber: 79
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: `${secondary} bg-lavender text-purple`,
                                        onClick: ()=>run(false),
                                        children: "▷ 実行"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 257,
                                        columnNumber: 303
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: primary,
                                        onClick: ()=>run(true),
                                        children: "提出 →"
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 257,
                                        columnNumber: 416
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 257,
                                columnNumber: 275
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 257,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 255,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-live": "polite",
                className: "bg-paper p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: eyebrow,
                        children: "OUTPUT  /  実行結果"
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 260,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-[13px] text-muted",
                        children: unsupported ? 'このプレビューは用意された候補のみテストできます。任意のC#コードのコンパイルには対応していません。' : result ? `${result.submitted ? '提出結果' : 'テスト結果'}：${passed} / ${result.tests.length} 件成功（ブラウザ内のサンプルテスト）` : '「実行」を押すと、ここにテスト結果が表示されます。'
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 261,
                        columnNumber: 7
                    }, this),
                    result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-2 grid gap-1 text-sm",
                        children: result.tests.map((test, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    "[",
                                    test.input.join(', '),
                                    "]：",
                                    test.actual,
                                    "（期待値 ",
                                    test.expected,
                                    "）— ",
                                    test.actual === test.expected ? '成功' : '失敗'
                                ]
                            }, i, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 262,
                                columnNumber: 89
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 262,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 259,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 245,
        columnNumber: 10
    }, this);
}
function Practice({ mode, done, complete }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PageTitle, {
                kind: "practice",
                number: mode.n,
                label: mode.id === 'cards' ? mode.en : mode.id === 'quiz' ? 'VOCABULARY' : mode.id === 'syntax' ? 'SYNTAX DRILL' : mode.label,
                title: mode.title,
                description: mode.intro,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `${panel} hidden shrink-0 items-center gap-3 px-3.5 py-3.5 sm:flex`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            className: "font-mono text-xl text-purple",
                            children: mode.icon
                        }, void 0, false, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 270,
                            columnNumber: 92
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-mono text-[10px] tracking-wider text-muted",
                                    children: "STUDY MODE"
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 270,
                                    columnNumber: 182
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 text-[13px] font-bold",
                                    children: mode.study
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 270,
                                    columnNumber: 259
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 270,
                            columnNumber: 177
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/code_new/src/App.tsx",
                    lineNumber: 270,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 269,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `grid items-start gap-6 ${mode.id === 'coding' ? 'lg:grid-cols-[minmax(0,1fr)_326px]' : 'lg:grid-cols-[minmax(0,1fr)_300px]'}`,
                children: [
                    mode.id === 'coding' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Coding, {}, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 273,
                        columnNumber: 31
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: `${panel} min-w-0 p-5 sm:p-6`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: eyebrow,
                                        children: mode.label
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 274,
                                        columnNumber: 66
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "whitespace-pre font-mono text-xs tracking-wide text-muted",
                                        children: questionTag(mode)
                                    }, void 0, false, {
                                        fileName: "[project]/code_new/src/App.tsx",
                                        lineNumber: 274,
                                        columnNumber: 105
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 274,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 h-[3px] rounded-full bg-line",
                                role: "progressbar",
                                "aria-label": "学習セッションの進捗",
                                "aria-valuemin": 0,
                                "aria-valuemax": mode.total,
                                "aria-valuenow": mode.index,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full rounded-full bg-purple",
                                    style: {
                                        width: `${mode.index / mode.total * 100}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/code_new/src/App.tsx",
                                    lineNumber: 275,
                                    columnNumber: 175
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 275,
                                columnNumber: 9
                            }, this),
                            mode.id === 'cards' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Flashcard, {
                                onComplete: complete
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 276,
                                columnNumber: 32
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Quiz, {
                                mode: mode,
                                onComplete: complete
                            }, void 0, false, {
                                fileName: "[project]/code_new/src/App.tsx",
                                lineNumber: 276,
                                columnNumber: 70
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 273,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sidebar, {
                        mode: mode,
                        done: done
                    }, void 0, false, {
                        fileName: "[project]/code_new/src/App.tsx",
                        lineNumber: 278,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 272,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 268,
        columnNumber: 10
    }, this);
}
function App() {
    const [path, setPath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [completed, setCompleted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const change = ()=>setPath(window.location.hash);
        change();
        window.addEventListener('hashchange', change);
        return ()=>window.removeEventListener('hashchange', change);
    }, []);
    const previousPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(path);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (path !== previousPath.current) {
            previousPath.current = path;
            window.scrollTo(0, 0);
            document.querySelector('[data-page-title]')?.focus({
                preventScroll: true
            });
        }
    }, [
        path
    ]);
    const [, slug, section] = path.split('/');
    const mode = modes.find((item)=>item.id === slug);
    const practice = mode && section === 'practice';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-dvh flex-col bg-workspace text-ink",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                mode: mode
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 304,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: `${wrap} flex flex-1 flex-col gap-7 pb-9 ${practice ? 'pt-[37px]' : mode ? 'pt-[32px]' : 'pt-[46px]'}`,
                children: mode ? practice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Practice, {
                    mode: mode,
                    done: !!completed[mode.id],
                    complete: (value)=>{
                        if (value) setCompleted((current)=>({
                                ...current,
                                [mode.id]: true
                            }));
                    }
                }, void 0, false, {
                    fileName: "[project]/code_new/src/App.tsx",
                    lineNumber: 306,
                    columnNumber: 26
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(QuestionList, {
                    mode: mode
                }, void 0, false, {
                    fileName: "[project]/code_new/src/App.tsx",
                    lineNumber: 306,
                    columnNumber: 175
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Home, {}, void 0, false, {
                    fileName: "[project]/code_new/src/App.tsx",
                    lineNumber: 306,
                    columnNumber: 206
                }, this)
            }, path, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 305,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "border-t border-line",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-[17px] text-xs text-muted`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono tracking-[1.4px]",
                            children: "C# STUDIO  /  PRACTICE WORKSPACE"
                        }, void 0, false, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 308,
                            columnNumber: 162
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$code_new$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "C# の基礎を、ひとつずつ。"
                        }, void 0, false, {
                            fileName: "[project]/code_new/src/App.tsx",
                            lineNumber: 308,
                            columnNumber: 256
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/code_new/src/App.tsx",
                    lineNumber: 308,
                    columnNumber: 46
                }, this)
            }, void 0, false, {
                fileName: "[project]/code_new/src/App.tsx",
                lineNumber: 308,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/code_new/src/App.tsx",
        lineNumber: 303,
        columnNumber: 10
    }, this);
}
})];})()

//# sourceMappingURL=code_new_1qmws8fmoy3eg._.js.map