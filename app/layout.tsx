import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Noto_Sans_TC } from 'next/font/google'
import './globals.css'

const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto-sans-tc',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '越南北江美食地圖｜Zen Central Hotel 周邊吃什麼',
  description:
    '北江出差必收！Zen Central Hotel 周邊餐廳、咖啡甜點、手搖飲一次看，附必點推薦、人均價位與 Google 導航。',
  generator: 'v0.app',
  openGraph: {
    title: '越南北江美食地圖',
    description: 'Zen Central Hotel 周邊餐廳攻略，附必點推薦與導航。',
    locale: 'zh_TW',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#faf8f5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-Hant-TW" className={`${notoSansTC.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
