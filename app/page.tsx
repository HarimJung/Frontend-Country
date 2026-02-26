"use client"

import {
  PageWrapper,
  HeroSection,
  SectionHeader,
  ChartCard,
  ScrollFadeIn,
  SummaryFan,
  StoryBlock,
} from "@/components/climate"

/* ------------------------------------------------------------------ */
/*  Placeholder Chart                                                 */
/* ------------------------------------------------------------------ */
function PlaceholderChart({
  label,
  height = "h-72",
}: {
  label: string
  height?: string
}) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 ${height}`}
    >
      <p className="text-sm text-slate-400">
        {"{"} Your <span className="font-medium text-slate-500">{label}</span>{" "}
        chart here {"}"}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Insight Panel                                                     */
/* ------------------------------------------------------------------ */
function InsightPanel({
  tag,
  tagColor = "text-emerald-600",
  children,
}: {
  tag: string
  tagColor?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-3">
      <p className={`text-xs font-semibold uppercase tracking-wider ${tagColor}`}>
        {tag}
      </p>
      <div className="text-sm leading-relaxed text-slate-600 md:text-base md:leading-relaxed">
        {children}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Metric Row                                                        */
/* ------------------------------------------------------------------ */
function MetricRow({
  metrics,
}: {
  metrics: { value: string; label: string; sub?: string }[]
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {metrics.map((m, i) => (
        <ScrollFadeIn key={i} delay={i * 0.06} direction="up" distance={20}>
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">{m.value}</p>
            <p className="text-xs text-slate-500">{m.label}</p>
            {m.sub && (
              <p className="mt-0.5 text-[10px] text-slate-400">{m.sub}</p>
            )}
          </div>
        </ScrollFadeIn>
      ))}
    </div>
  )
}

/* ================================================================== */
/*  Page                                                              */
/* ================================================================== */

export default function CountryPage() {
  return (
    <PageWrapper>
      {/* ═══════════════════════════════════════ HERO ═══════════════════════════════════════ */}
      <HeroSection
        countryName="South Korea"
        region="Eastern Asia"
        incomeGroup="High Income"
        population="Pop. 51,635,000"
        heroNumber={11.4}
        heroDecimals={1}
        heroSuffix="t"
        heroLabel={`CO\u2082 per capita, 2023`}
        stats={[
          { label: "CO\u2082/capita", value: "11.4t" },
          { label: "Renewable", value: "9.0%" },
          { label: "Decoupling", value: "+0.30" },
        ]}
      />

      {/* ═══════════════════════════════════════ EMISSIONS ═══════════════════════════════════════ */}
      <SectionHeader
        category="emissions"
        title="Emissions Trajectory"
        subtitle="Emissions are shifting. But is it enough?"
      />

      {/* -- Total & Per Capita (text left, chart right) -- */}
      <StoryBlock
        layout="text-left"
        insight={
          <InsightPanel tag="Pre-Paris (2000-2014)" tagColor="text-emerald-600">
            <p>
              {`South Korea's emissions grew at +1.62%/yr. The long-term CAGR (2000\u20132023) was +0.97%/yr.`}
            </p>
            <p className="mt-3">
              {`Post-Paris, the rate shifted to -1.25%/yr \u2014 a -2.88pp shift. Per capita emissions reached 9.41 in 2023.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="emissions"
          title="Total & Per Capita CO\u2082"
          subtitle="Source: World Bank / GCB / EDGAR"
        >
          <PlaceholderChart label="Total & Per Capita Trends" height="h-80" />
        </ChartCard>
      </StoryBlock>

      {/* -- Pre-Paris vs Post-Paris (text right, chart left) -- */}
      <StoryBlock
        layout="text-right"
        delay={0.05}
        insight={
          <InsightPanel tag="Post-Paris Shift" tagColor="text-emerald-600">
            <p>
              {`After Paris, the rate shifted to -1.25%/yr. This ranks 4th largest deceleration among tracked countries.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="emissions"
          title="Pre-Paris vs Post-Paris"
          badge="Key Comparison"
        >
          <PlaceholderChart label="Pre vs Post Paris" height="h-72" />
        </ChartCard>
      </StoryBlock>

      {/* -- Emissions by Sector (full width) -- */}
      <StoryBlock layout="full" delay={0.05}>
        <ChartCard
          category="emissions"
          title="Emissions by Sector (2023)"
          subtitle="Source: Climate TRACE 2023"
        >
          <PlaceholderChart label="Emissions by Sector Stacked Bar" height="h-80" />
        </ChartCard>
      </StoryBlock>

      {/* -- Fossil CO2 by Fuel (text left) -- */}
      <StoryBlock
        layout="text-left"
        delay={0.05}
        insight={
          <InsightPanel tag="Sector Breakdown" tagColor="text-emerald-600">
            <p>
              {`Transportation dominates at 16.7% of total emissions. Power follows at 16.7%. Total: 424,790 Dt CO\u2082e.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="emissions"
          title="Fossil CO\u2082 by Fuel Type"
        >
          <PlaceholderChart label="Fossil CO2 by Fuel Type Area Chart" height="h-72" />
        </ChartCard>
      </StoryBlock>

      {/* ═══════════════════════════════════════ ENERGY ═══════════════════════════════════════ */}
      <SectionHeader
        category="energy"
        title="Energy Transition"
        subtitle="The energy transition is underway."
      />

      {/* -- Electricity Mix (text right) -- */}
      <StoryBlock
        layout="text-right"
        insight={
          <InsightPanel tag="Renewables Progress" tagColor="text-amber-600">
            <p>
              {`9.0% of electricity comes from renewables. That is +4.5pp over 5 years. Fossil fuels still make up 61.8%.`}
            </p>
            <p className="mt-3">
              {`Nuclear at 29.2% provides a significant low-carbon base load.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="energy"
          title="Electricity Generation Mix (2023)"
          subtitle="Source: Ember Electricity Review 2023"
        >
          <PlaceholderChart label="Electricity Generation Mix Sankey" height="h-80" />
        </ChartCard>
      </StoryBlock>

      {/* -- Cumulative metrics (full width) -- */}
      <StoryBlock layout="full" delay={0.05}>
        <MetricRow
          metrics={[
            { value: "20.1 Gt", label: "Cumulative CO\u2082", sub: "Total since 1850" },
            { value: "1.11%", label: "Share of global", sub: "Cumulative share since 1850" },
            { value: "0.011\u00B0C", label: "Warming caused", sub: "by this country" },
          ]}
        />
      </StoryBlock>

      {/* -- Temperature by gas (text left) -- */}
      <StoryBlock
        layout="text-left"
        delay={0.05}
        insight={
          <InsightPanel tag="Gas Breakdown" tagColor="text-amber-600">
            <p>
              {`CO\u2082 dominates the warming contribution, followed by methane. N\u2082O contribution is relatively small.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="energy"
          title="Temperature Contribution by Gas"
        >
          <PlaceholderChart label="Temperature Contribution" height="h-72" />
        </ChartCard>
      </StoryBlock>

      {/* -- Methane & N2O (full width) -- */}
      <StoryBlock layout="full" delay={0.05}>
        <ChartCard
          category="energy"
          title="Methane & Nitrous Oxide"
        >
          <PlaceholderChart label="Methane & N2O Trends" height="h-72" />
        </ChartCard>
      </StoryBlock>

      {/* ═══════════════════════════════════════ ECONOMY ═══════════════════════════════════════ */}
      <SectionHeader
        category="economy"
        title="Economic Decoupling"
        subtitle="Is GDP growth decoupled from emissions growth?"
      />

      {/* -- GDP vs Emissions (text right) -- */}
      <StoryBlock
        layout="text-right"
        insight={
          <InsightPanel tag="Decoupling Score" tagColor="text-blue-600">
            <p>
              {`Score: +0.30. South Korea shows moderate decoupling. GDP grew faster than emissions by +2.79pp/yr since 2015.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="economy"
          title="GDP vs Emissions Growth"
          badge="Decoupling"
        >
          <PlaceholderChart label="GDP vs Emissions" height="h-80" />
        </ChartCard>
      </StoryBlock>

      {/* -- Carbon intensity + ranking -- */}
      <StoryBlock layout="full" delay={0.05}>
        <MetricRow
          metrics={[
            { value: "632.9 Ft", label: "CO\u2082/yr", sub: "All greenhouse gas" },
            { value: "12.2", label: "tCO\u2082e/capita", sub: "Total GHG per person" },
            { value: "4th", label: "Global rank", sub: "Largest deceleration" },
          ]}
        />
      </StoryBlock>

      {/* ═══════════════════════════════════════ VULNERABILITY ═══════════════════════════════════════ */}
      <SectionHeader
        category="vulnerability"
        title="Climate Vulnerability & Resilience"
        subtitle="How prepared is South Korea?"
      />

      {/* -- Vulnerability scatter (text left) -- */}
      <StoryBlock
        layout="text-left"
        insight={
          <InsightPanel tag="Readiness & Vulnerability" tagColor="text-rose-600">
            <p>
              {`South Korea ranks 1st in climate readiness (score: 0.722). Vulnerability stands at 0.357 \u2014 indicating moderate climate exposure.`}
            </p>
          </InsightPanel>
        }
      >
        <ChartCard
          category="vulnerability"
          title="Vulnerability vs Readiness"
          subtitle="Source: ND-GAIN Country Index 2023"
        >
          <PlaceholderChart label="Vulnerability vs Readiness Scatter" height="h-80" />
        </ChartCard>
      </StoryBlock>

      {/* -- Climate equity (full) -- */}
      <StoryBlock layout="full" delay={0.05}>
        <ChartCard
          category="vulnerability"
          title="Climate Equity: Who Polluted vs Who Suffers"
        >
          <PlaceholderChart label="Climate Equity Chart" height="h-72" />
        </ChartCard>
      </StoryBlock>

      {/* ═══════════════════════════════════════ KEY TAKEAWAYS ═══════════════════════════════════════ */}
      <SummaryFan
        title="Key Takeaways"
        subtitle="South Korea at a glance"
        cards={[
          {
            title: "Emissions",
            content: (
              <p>
                {`CO\u2082 per capita at 11.4t remains high. Post-Paris shift of -1.25%/yr shows early progress.`}
              </p>
            ),
            bgClass: "bg-emerald-600",
            textClass: "text-white",
          },
          {
            title: "Diagnosis",
            content: (
              <div className="space-y-1.5">
                <p>{"Renewable: 9.0%"}</p>
                <p>{"Fossil: 61.8%"}</p>
                <p>{"Decoupling: +0.30"}</p>
              </div>
            ),
            bgClass: "bg-slate-900",
            textClass: "text-white",
          },
          {
            title: "Transition",
            content: (
              <p>
                {`Fossil fuel dependency (61.8%) remains a key driver. Nuclear at 29.2% provides low-carbon base.`}
              </p>
            ),
            bgClass: "bg-amber-500",
            textClass: "text-white",
          },
        ]}
      />

      {/* ═══════════════════════════════════════ DATA SOURCES ═══════════════════════════════════════ */}
      <ScrollFadeIn className="mt-16" scale>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
          <h3 className="mb-4 text-base font-semibold text-slate-900">
            Data Sources
          </h3>
          <p className="mb-5 text-xs text-slate-400">
            {`All data sourced from World Bank, WRI, Ember, EDGAR, Our World in Data, and Climate TRACE. 2000\u20132023.`}
          </p>
          <div className="space-y-2">
            {[
              "Derived Indicators",
              "Emissions (5)",
              "Energy (4)",
              "Economy (4)",
              "Climate Risk (4)",
              "Derived (2)",
            ].map((source) => (
              <div
                key={source}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 text-sm text-slate-600"
              >
                <span>{source}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-slate-300"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </ScrollFadeIn>

      {/* ═══════════════════════════════════════ FOOTER CTA ═══════════════════════════════════════ */}
      <ScrollFadeIn className="mt-12 flex justify-center" scale>
        <a
          href="#"
          className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-all hover:border-slate-300 hover:shadow-md"
        >
          View all countries
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="transition-transform group-hover:translate-x-1"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </ScrollFadeIn>
    </PageWrapper>
  )
}
