import type { Metadata } from "next"
import "../src/index.css"

export const metadata: Metadata = {
  title: "C# Studio | 基礎コース",
  description: "C# の基礎を学べる練習ワークスペース",
  icons: { icon: "/favicon.png" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
