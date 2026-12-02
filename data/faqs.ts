import esFaqs from "@/messages/es/faq.json"
import enFaqs from "@/messages/en/faq.json"
import { getTranslationLocale, type AppLocale } from "@/i18n/locales"
import { tours } from "@/data/promotions"

export type Faq = {
    question: string
    answer: string
}

type FaqSection = "home" | "packages" | "contact"

const faqs = {
    es: esFaqs.Faqs,
    en: enFaqs.Faqs,
} as const

export function getLocalizedFaqs(locale: AppLocale, section: FaqSection): Faq[] {
    const translationLocale = getTranslationLocale(locale)
    const faqLocale = translationLocale in faqs ? translationLocale as keyof typeof faqs : "es"

    const tourPrices = tours.map((tour) => tour.price)
    const priceValues: Record<string, string> = {
        minPrice: String(Math.min(...tourPrices)),
        maxPrice: String(Math.max(...tourPrices)),
    }
    const fillPrices = (text: string) => text.replace(/\{(minPrice|maxPrice)\}/g, (_, key: string) => priceValues[key])

    return faqs[faqLocale][section].map((item) => ({
        question: fillPrices(item.question),
        answer: fillPrices(item.answer),
    }))
}
