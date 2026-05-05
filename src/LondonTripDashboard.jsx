import React, { useState, useEffect, useMemo } from "react";
import {
  Plane,
  MapPin,
  Clock,
  Train,
  Car,
  Home,
  Cloud,
  CheckCircle2,
  Circle,
  ChevronRight,
  Phone,
  Luggage,
  FileText,
  Ticket,
  Smartphone,
  Globe,
  Sparkles,
  Coffee,
  ArrowUpRight,
} from "lucide-react";

/**
 * London Trip 2026 Dashboard
 * Mobile-first, soft Indigo/Slate palette, refined airline-app aesthetic.
 */
export default function LondonTripDashboard() {
  const [activeTab, setActiveTab] = useState("outbound");
  const [checklist, setChecklist] = useState({
    eta: false,
    passport: false,
    boarding: false,
    uber: false,
  });

  // Departure: 7 May 2026, 12:00 Berlin local
  const departure = useMemo(() => new Date("2026-05-07T12:00:00+02:00"), []);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const countdown = useMemo(() => {
    const ms = departure.getTime() - now.getTime();
    const total = Math.max(0, ms);
    const days = Math.floor(total / 86_400_000);
    const hours = Math.floor((total % 86_400_000) / 3_600_000);
    const minutes = Math.floor((total % 3_600_000) / 60_000);
    return { days, hours, minutes, departed: ms <= 0 };
  }, [departure, now]);

  const toggle = (k) => setChecklist((c) => ({ ...c, [k]: !c[k] }));

  const mapsUrl = (q) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/40 to-slate-100 text-slate-800 antialiased selection:bg-indigo-200/60">
      {/* Decorative top blur */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-md px-5 pb-28 pt-8 sm:max-w-xl sm:px-8">
        {/* HEADER */}
        <header className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-indigo-500">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} />
              Trip Brief
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[10px] font-medium text-slate-600 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </div>
          </div>

          <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] tracking-tight text-slate-900">
            London Trip
            <span className="ml-1 align-top text-base font-sans font-semibold text-indigo-500">
              2026
            </span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            7 May to 11 May, 2026 · Berlin to London Stansted
          </p>

          {/* Countdown card */}
          <div className="mt-5 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-indigo-600 via-indigo-500 to-violet-500 p-5 text-white shadow-xl shadow-indigo-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-indigo-100/90">
                <Clock className="h-3.5 w-3.5" />
                Countdown to Departure
              </div>
              <div className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium backdrop-blur">
                7 May · 12:00 BER
              </div>
            </div>

            <div className="mt-4 flex items-end gap-4">
              <CountUnit value={countdown.days} label="Days" />
              <span className="pb-2 text-2xl font-light text-white/40">:</span>
              <CountUnit value={countdown.hours} label="Hours" />
              <span className="pb-2 text-2xl font-light text-white/40">:</span>
              <CountUnit value={countdown.minutes} label="Min" />
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-indigo-100/90">
              <span className="flex items-center gap-1.5">
                <Globe className="h-3 w-3" />
                Berlin UTC+2 · London UTC+1
              </span>
              <span className="font-medium">Δ -1h in London</span>
            </div>
          </div>
        </header>

        {/* WEATHER */}
        <WeatherCard />

        {/* TABS */}
        <nav className="mt-6 grid grid-cols-3 gap-1 rounded-2xl border border-slate-200/80 bg-white/80 p-1 shadow-sm backdrop-blur">
          {[
            { id: "outbound", label: "Outbound", icon: Plane },
            { id: "stay", label: "Stay", icon: Home },
            { id: "inbound", label: "Inbound", icon: Plane },
          ].map((t) => {
            const active = activeTab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`relative flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    t.id === "inbound" ? "rotate-180" : ""
                  }`}
                />
                {t.label}
              </button>
            );
          })}
        </nav>

        {/* CONTENT */}
        <section className="mt-5 space-y-4">
          {activeTab === "outbound" && (
            <OutboundView mapsUrl={mapsUrl} />
          )}
          {activeTab === "stay" && <StayView mapsUrl={mapsUrl} />}
          {activeTab === "inbound" && (
            <InboundView mapsUrl={mapsUrl} />
          )}
        </section>

        {/* CHECKLIST */}
        <section className="mt-8">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-serif text-xl text-slate-900">Pre-flight Checklist</h2>
            <span className="text-xs text-slate-400">
              {Object.values(checklist).filter(Boolean).length}/4
            </span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm">
            <ChecklistItem
              checked={checklist.eta}
              onToggle={() => toggle("eta")}
              icon={FileText}
              label="ETA Document"
              hint="UK Electronic Travel Authorisation"
            />
            <ChecklistItem
              checked={checklist.passport}
              onToggle={() => toggle("passport")}
              icon={Ticket}
              label="Passport"
              hint="Min. 6 months validity"
            />
            <ChecklistItem
              checked={checklist.boarding}
              onToggle={() => toggle("boarding")}
              icon={Plane}
              label="Boarding Pass"
              hint="Ryanair app, downloaded offline"
            />
            <ChecklistItem
              checked={checklist.uber}
              onToggle={() => toggle("uber")}
              icon={Smartphone}
              label="Uber App updated"
              hint="Payment method verified"
              last
            />
          </div>
        </section>

        {/* Footer */}
        <p className="mt-10 text-center text-[11px] text-slate-400">
          Have a smooth flight, Nils.
        </p>
      </div>
    </div>
  );
}

/* --------------------------------- Pieces --------------------------------- */

function CountUnit({ value, label }) {
  return (
    <div className="flex flex-col">
      <span className="font-serif text-5xl font-light leading-none tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-indigo-100/80">
        {label}
      </span>
    </div>
  );
}

function WeatherCard() {
  return (
    <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 text-indigo-500">
          <Cloud className="h-5 w-5" strokeWidth={2} />
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
            London · May avg
          </div>
          <div className="mt-0.5 text-base font-semibold text-slate-900">
            15°C · Partly cloudy
          </div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-[11px] text-slate-400">Pack</div>
        <div className="text-sm font-medium text-slate-700">Light jacket</div>
      </div>
    </div>
  );
}

function SectionHeader({ icon: Icon, eyebrow, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon className="h-4 w-4" strokeWidth={2.2} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-indigo-500">
          {eyebrow}
        </div>
        <div className="font-serif text-lg leading-tight text-slate-900">
          {title}
        </div>
        {subtitle && (
          <div className="mt-0.5 text-xs text-slate-500">{subtitle}</div>
        )}
      </div>
    </div>
  );
}

function FlightCard({
  airline,
  flight,
  from,
  fromCity,
  to,
  toCity,
  depart,
  arrive,
  duration,
  date,
  zone,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-dashed border-slate-200 bg-slate-50/60 px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-indigo-600 text-white">
            <Plane className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-slate-500">{airline}</div>
            <div className="text-xs font-semibold tracking-wide text-slate-900">
              {flight}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
            {date}
          </div>
          <div className="text-[11px] font-medium text-slate-600">{zone}</div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 py-5">
        <div>
          <div className="font-serif text-3xl tracking-tight text-slate-900">
            {from}
          </div>
          <div className="text-[11px] text-slate-500">{fromCity}</div>
          <div className="mt-2 text-sm font-medium text-slate-800 tabular-nums">
            {depart}
          </div>
        </div>

        <div className="flex flex-col items-center text-slate-300">
          <Plane
            className="h-4 w-4 rotate-90 text-indigo-400"
            strokeWidth={2}
          />
          <div className="my-1 h-px w-16 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
          <div className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
            {duration}
          </div>
        </div>

        <div className="text-right">
          <div className="font-serif text-3xl tracking-tight text-slate-900">
            {to}
          </div>
          <div className="text-[11px] text-slate-500">{toCity}</div>
          <div className="mt-2 text-sm font-medium text-slate-800 tabular-nums">
            {arrive}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepRow({ time, icon: Icon, title, detail, highlight, last }) {
  return (
    <div className="relative flex gap-3 px-4 py-3">
      {!last && (
        <span className="absolute left-[2.05rem] top-10 bottom-0 w-px bg-slate-200" />
      )}
      <div
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
          highlight
            ? "border-indigo-200 bg-indigo-50 text-indigo-600"
            : "border-slate-200 bg-white text-slate-500"
        }`}
      >
        <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
      </div>
      <div className="flex-1 pb-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-sm font-semibold text-slate-900">{title}</div>
          <div className="text-[11px] font-medium tabular-nums text-slate-500">
            {time}
          </div>
        </div>
        {detail && (
          <div className="mt-0.5 text-xs leading-relaxed text-slate-500">
            {detail}
          </div>
        )}
      </div>
    </div>
  );
}

function MapLinkCard({ label, address, query, mapsUrl, icon: Icon = MapPin }) {
  return (
    <a
      href={mapsUrl(query || address)}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all hover:-translate-y-[1px] hover:border-indigo-200 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white">
          <Icon className="h-4 w-4" strokeWidth={2} />
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
            {label}
          </div>
          <div className="mt-0.5 text-sm font-medium leading-snug text-slate-900">
            {address}
          </div>
        </div>
      </div>
      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600" />
    </a>
  );
}

function ChecklistItem({ checked, onToggle, icon: Icon, label, hint, last }) {
  return (
    <button
      onClick={onToggle}
      className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 ${
        last ? "" : "border-b border-slate-100"
      }`}
    >
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-slate-50 text-slate-500">
        <Icon className="h-4 w-4" strokeWidth={2} />
      </div>
      <div className="flex-1">
        <div
          className={`text-sm font-medium ${
            checked ? "text-slate-400 line-through" : "text-slate-900"
          }`}
        >
          {label}
        </div>
        <div className="text-[11px] text-slate-400">{hint}</div>
      </div>
      {checked ? (
        <CheckCircle2 className="h-5 w-5 text-emerald-500" strokeWidth={2} />
      ) : (
        <Circle className="h-5 w-5 text-slate-300" strokeWidth={1.8} />
      )}
    </button>
  );
}

/* ---------------------------------- Views --------------------------------- */

function OutboundView({ mapsUrl }) {
  return (
    <>
      <SectionHeader
        icon={Plane}
        eyebrow="Thursday · 7 May"
        title="Berlin to London Stansted"
        subtitle="Plenty of buffer at BER. Aim to be airside by 11:00."
      />

      <FlightCard
        airline="Ryanair"
        flight="FR 177"
        from="BER"
        fromCity="Berlin Brandenburg"
        to="STN"
        toCity="London Stansted"
        depart="12:00"
        arrive="12:50"
        duration="1h 50m"
        date="7 May 2026"
        zone="CEST → BST"
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <Train className="h-4 w-4 text-indigo-600" strokeWidth={2.2} />
            <div className="text-sm font-semibold text-slate-900">
              Departure Route · BER
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Target 10:00 at BER
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          <StepRow
            time="09:15"
            icon={Home}
            title="Leave home"
            detail="Eylauer Str. or Rathaus Schöneberg"
            highlight
          />
          <StepRow
            time="09:20"
            icon={Train}
            title="S-Bahn / Regional"
            detail="Direction Flughafen BER · ~40 min ride"
          />
          <StepRow
            time="10:00"
            icon={MapPin}
            title="Arrive BER Terminal 1"
            detail="Drop-off, security, walk to gate"
          />
          <StepRow
            time="12:00"
            icon={Plane}
            title="Take-off · FR 177"
            detail="Ryanair · seat as per booking"
            last
          />
        </div>
      </div>

      <MapLinkCard
        label="Origin"
        address="Eylauer Str. 10, Berlin"
        query="Eylauer Str. 10, 10965 Berlin"
        mapsUrl={mapsUrl}
        icon={Home}
      />
      <MapLinkCard
        label="Airport"
        address="Berlin Brandenburg Airport (BER), Terminal 1"
        query="Berlin Brandenburg Airport BER Terminal 1"
        mapsUrl={mapsUrl}
        icon={Plane}
      />
      <MapLinkCard
        label="Destination · ETA 15:00 local"
        address="Flat D, 114 Amhurst Road, London E8 2AG"
        query="114 Amhurst Road, London E8 2AG"
        mapsUrl={mapsUrl}
        icon={MapPin}
      />
    </>
  );
}

function StayView({ mapsUrl }) {
  return (
    <>
      <SectionHeader
        icon={Home}
        eyebrow="7 May → 11 May"
        title="Hackney, East London"
        subtitle="Four nights · self check-in"
      />

      <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="relative h-32 bg-gradient-to-br from-indigo-200 via-indigo-100 to-rose-100">
          <div className="absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_30%,white,transparent_55%)]" />
          <div className="absolute bottom-3 left-4 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-slate-700 backdrop-blur">
            E8 · Hackney Downs
          </div>
        </div>
        <div className="p-5">
          <div className="font-serif text-xl text-slate-900">Flat D</div>
          <div className="mt-0.5 text-sm text-slate-500">
            114 Amhurst Road, London E8 2AG
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <Stat label="Check-in" value="15:00" />
            <Stat label="Check-out" value="11:00" />
            <Stat label="Nights" value="4" />
          </div>

          <a
            href={mapsUrl("114 Amhurst Road, London E8 2AG")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <MapPin className="h-4 w-4" />
            Open in Google Maps
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <MiniTip
          icon={Coffee}
          title="Closest coffee"
          detail="Walk along Amhurst Rd. towards Hackney Downs."
        />
        <MiniTip
          icon={Train}
          title="Best station"
          detail="Hackney Downs · Overground & TfL Rail."
        />
      </div>
    </>
  );
}

function InboundView({ mapsUrl }) {
  return (
    <>
      <SectionHeader
        icon={Plane}
        eyebrow="Monday · 11 May"
        title="London Stansted to Berlin"
        subtitle="Late arrival in Berlin. Pre-book the ride home."
      />

      <FlightCard
        airline="Ryanair"
        flight="FR 176"
        from="STN"
        fromCity="London Stansted"
        to="BER"
        toCity="Berlin Brandenburg"
        depart="20:00"
        arrive="22:45"
        duration="1h 45m"
        date="11 May 2026"
        zone="BST → CEST"
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <Train className="h-4 w-4 text-indigo-600" strokeWidth={2.2} />
            <div className="text-sm font-semibold text-slate-900">
              Route to STN
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Be airside by 19:15
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          <StepRow
            time="17:05"
            icon={Home}
            title="Leave Hackney Downs"
            detail="Train towards Tottenham Hale"
            highlight
          />
          <StepRow
            time="17:25"
            icon={Train}
            title="Tottenham Hale"
            detail="Change to Stansted Express"
          />
          <StepRow
            time="18:15"
            icon={MapPin}
            title="Arrive STN"
            detail="Security, then duty-free if time"
          />
          <StepRow
            time="20:00"
            icon={Plane}
            title="Take-off · FR 176"
            detail="Ryanair · check seat assignment"
            last
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-4 py-3">
          <div className="flex items-center gap-2">
            <Car className="h-4 w-4 text-indigo-600" strokeWidth={2.2} />
            <div className="text-sm font-semibold text-slate-900">
              Route Home from BER
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
            ~30 min · ~€60
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          <StepRow
            time="22:45"
            icon={Plane}
            title="Land at BER"
            detail="Local time CEST · clocks already +1h"
            highlight
          />
          <StepRow
            time="23:00"
            icon={Luggage}
            title="Baggage & exit"
            detail="Walk to Uber pickup zone, Terminal 1"
          />
          <StepRow
            time="23:30"
            icon={Home}
            title="Home · Eylauer Str. 10"
            detail="Approx. arrival, traffic dependent"
            last
          />
        </div>

        <div className="border-t border-slate-100 bg-gradient-to-br from-indigo-600 to-violet-600 p-4">
          <a
            href="uber://?action=setPickup&pickup=my_location"
            className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-white text-indigo-600">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-indigo-100/80">
                  One tap
                </div>
                <div className="text-sm font-semibold">Call Uber from BER</div>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-white/80" />
          </a>
        </div>
      </div>

      <MapLinkCard
        label="Train origin"
        address="Hackney Downs Station, London"
        query="Hackney Downs Station London"
        mapsUrl={mapsUrl}
        icon={Train}
      />
      <MapLinkCard
        label="Home"
        address="Eylauer Str. 10, 10965 Berlin"
        query="Eylauer Str. 10, 10965 Berlin"
        mapsUrl={mapsUrl}
        icon={Home}
      />
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 px-2 py-2.5">
      <div className="text-[10px] uppercase tracking-wider text-slate-400">
        {label}
      </div>
      <div className="mt-0.5 font-serif text-base text-slate-900">{value}</div>
    </div>
  );
}

function MiniTip({ icon: Icon, title, detail }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <Icon className="h-4 w-4 text-indigo-500" />
      <div className="mt-2 text-sm font-semibold text-slate-900">{title}</div>
      <div className="mt-1 text-[11px] leading-relaxed text-slate-500">
        {detail}
      </div>
    </div>
  );
}
