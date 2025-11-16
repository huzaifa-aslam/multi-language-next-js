import Content from "@/components/content"
import { getTranslation } from "@/lib/i18n/translations"

export default function Home({ params }) {
  const locale = params.locale
  const heroData = getTranslation("hero", locale)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4 text-balance">{heroData.title}</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-2">{heroData.subtitle}</p>
          <p className="text-slate-500 dark:text-slate-400">{heroData.description}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Content />
      </div>
    </main>
  )
}
