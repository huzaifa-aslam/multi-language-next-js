"use client"

import { useParams, useRouter } from 'next/navigation'
import LanguageSwitcher from "@/components/language-switcher"
import { LOCALES } from "@/lib/i18n/locales"

export default function LocaleLayout({ children }) {
  const params = useParams()
  const locale = params.locale

  return (
    <html lang={locale}>
      <body className={`font-sans antialiased`}>
        {/* Header */}
        <div className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">🌍 Multi-Language App</h1>
            </div>
            <LanguageSwitcher currentLocale={locale} availableLocales={LOCALES} />
          </div>
        </div>

        {children}

        {/* Footer */}
        <footer className="bg-slate-900 dark:bg-slate-950 text-white mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
            <p className="text-slate-400">© 2025 Multi-Language App • {locale.toUpperCase()}</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
