"use client"

import { useRouter } from 'next/navigation'
import { usePathname } from 'next/navigation'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const LOCALE_LABELS = {
  en: "English",
  es: "Español",
  fr: "Français",
}

export default function LanguageSwitcher({ currentLocale, availableLocales }) {
  const router = useRouter()
  const pathname = usePathname()

  const handleLanguageChange = (newLocale) => {
    // Replace the locale in the pathname
    const segments = pathname.split("/")
    segments[1] = newLocale
    router.push(segments.join("/"))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="px-4 py-2 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-all">
        {LOCALE_LABELS[currentLocale] || currentLocale}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {availableLocales.map((locale) => (
          <DropdownMenuItem
            key={locale}
            onClick={() => handleLanguageChange(locale)}
            className={currentLocale === locale ? "bg-blue-100 dark:bg-blue-900" : ""}
          >
            {LOCALE_LABELS[locale]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
