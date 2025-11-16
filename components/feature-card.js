export default function FeatureCard({ feature }) {
  const icons = ["🚀", "⚡", "🎨"]
  const icon = icons[Math.floor(Math.random() * icons.length)]

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.name}</h3>
      <p className="text-slate-600 dark:text-slate-300">{feature.description}</p>
    </div>
  )
}
