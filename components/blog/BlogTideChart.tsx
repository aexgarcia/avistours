import { AlertCircle } from "lucide-react"
import { getTranslations } from "next-intl/server"
import TideChart from "@/components/home/TideChart"
import { getTideSummary } from "@/services/tides"

/** Gráfico de marea del día dentro de un artículo del blog. */
export default async function BlogTideChart({ locale }: { locale: string }) {
    const t = await getTranslations({ locale, namespace: "Tides" })
    const tide = await getTideSummary()

    if (!tide.chart) {
        return null
    }

    return (
        <div className="my-8">
            <TideChart
                data={tide.chart}
                locale={locale}
                labels={{
                    title: t("chartTitle"),
                    height: t("chartHeight"),
                    now: t("now"),
                    high: t("high"),
                    low: t("low"),
                }}
            />
            <div className="mt-4 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
                <AlertCircle size={20} className="mt-1 shrink-0 text-amber-600" />
                <p className="text-sm leading-6 text-amber-800">
                    {t("notice")}
                </p>
            </div>
        </div>
    )
}
