import type { Metadata } from "next"

import "@loom/ui/globals.css"
import "./globals.css" // App-specific overrides
import { ThemeProvider } from "@/src/components/basics/theme/theme-provider"
import { cn } from "@loom/ui/lib/utils"

export const metadata: Metadata = {
  title: "圣彼得堡国立交通大学",
  description: "俄罗斯交通部直属重点高校，培养国际化交通、工程及管理精英人才",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh"
      suppressHydrationWarning
      className={cn("antialiased")}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
