"use client"

import { useParams } from 'next/navigation'
import FeatureCard from "./feature-card"
import { getTranslation } from "@/lib/i18n/translations"

export default function Content() {
  const params = useParams()
  const locale = params.locale

  const featuresData = getTranslation("features", locale)
  const contactData = getTranslation("contact", locale)
  const heroData = getTranslation("hero", locale)

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h2 className="text-5xl font-bold text-slate-900 dark:text-white text-balance">{heroData.title}</h2>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">{heroData.subtitle}</p>
      </div>

      {/* Features Grid */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{featuresData.title}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuresData.items.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 shadow-lg">
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">{contactData.title}</h3>
        <div className="space-y-4">
          <p className="text-slate-600 dark:text-slate-300"><span className="font-semibold">{contactData.email}:</span> hello@example.com</p>
          <p className="text-slate-600 dark:text-slate-300"><span className="font-semibold">{contactData.phone}:</span> +1 (555) 123-4567</p>
          <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            {contactData.send}
          </button>
        </div>
      </div>
    </div>
  )
}
