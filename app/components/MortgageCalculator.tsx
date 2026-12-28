"use client";

import { useMemo, useState } from "react";
import { localizePath, type Lang } from "@/lib/i18n/config";
import { keptState, useKeepState } from "@/lib/i18n/carryOver";
import type { Dictionary } from "@/lib/i18n";
import { fill } from "@/lib/i18n/rich";
import { BarChart3, Check, ArrowRight } from "lucide-react";

// ---------- math helpers ----------

const RATE_MIN = 1;
const RATE_MAX = 15;
const isValidRate = (v: number) => v >= RATE_MIN && v <= RATE_MAX;

// VA funding fee, purchase loans (percent of the loan amount).
// Source: va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs
// Checked December 2026. Shown for information; never added to the payment.
function vaFundingFeePct(downPct: number) {
  if (downPct >= 0.1) return { first: 1.25, later: 1.25 };
  if (downPct >= 0.05) return { first: 1.5, later: 1.5 };
  return { first: 2.15, later: 3.3 };
}

function calcMonthlyPI(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (principal <= 0) return 0;
  return r ? (principal * (r * (1 + r) ** n)) / ((1 + r) ** n - 1) : principal / n;
}

type YearPoint = { year: number; balance: number; cumInterest: number };

function buildSchedule(principal: number, annualRatePct: number, years: number, monthly: number): YearPoint[] {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  let balance = principal;
  let cumInterest = 0;
  const yearly: YearPoint[] = [{ year: 0, balance: principal, cumInterest: 0 }];
  for (let m = 1; m <= n; m++) {
    const interestPortion = balance * r;
    const principalPortion = Math.min(monthly - interestPortion, balance);
    balance = Math.max(balance - principalPortion, 0);
    cumInterest += interestPortion;
    if (m % 12 === 0 || m === n) {
      yearly.push({ year: Math.ceil(m / 12), balance, cumInterest });
    }
  }
  return yearly;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

// ---------- chart subcomponents ----------

function AmortChart({ schedule, yearShort }: { schedule: YearPoint[]; yearShort: string }) {
  const W = 400, H = 150, padL = 4, padR = 4, padT = 10, padB = 20;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const n = schedule.length;
  if (!n) return null;

  const maxY = Math.max(1, ...schedule.map((p) => p.balance), ...schedule.map((p) => p.cumInterest));
  const xAt = (i: number) => padL + (n > 1 ? i * (plotW / (n - 1)) : 0);
  const yAt = (v: number) => padT + plotH - (v / maxY) * plotH;

  const balPts = schedule.map((p, i) => `${xAt(i)},${yAt(p.balance)}`).join(" ");
  const intPts = schedule.map((p, i) => `${xAt(i)},${yAt(p.cumInterest)}`).join(" ");
  const areaPath = `M ${xAt(0)},${padT + plotH} L ${balPts} L ${xAt(n - 1)},${padT + plotH} Z`;

  const labelIdx = Array.from(new Set(n > 1 ? [0, Math.floor((n - 1) / 2), n - 1] : [0]));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full h-[150px]">
      {[0, 0.5, 1].map((t) => {
        const y = padT + plotH * t;
        return <line key={t} x1={padL} x2={W - padR} y1={y} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth={1} />;
      })}
      <path d={areaPath} fill="rgba(63,209,201,0.18)" stroke="none" />
      <polyline points={balPts} fill="none" stroke="#3fd1c9" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={intPts} fill="none" stroke="#f0b84f" strokeWidth={2} strokeDasharray="4 4" strokeLinejoin="round" strokeLinecap="round" />
      {labelIdx.map((i) => (
        <text
          key={i}
          x={xAt(i)}
          y={H - 4}
          fill="#93a3c4"
          fontSize={9}
          textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}
        >
          {fill(yearShort, { n: schedule[i].year })}
        </text>
      ))}
    </svg>
  );
}

function CostDoughnut({ principal, totalInterest, label }: { principal: number; totalInterest: number; label: string }) {
  const cx = 70, cy = 70, r = 54, sw = 16;
  const circumference = 2 * Math.PI * r;
  const total = principal + totalInterest;
  const principalPct = total > 0 ? principal / total : 0.5;

  return (
    <svg viewBox="0 0 140 140" className="w-[150px] h-[150px]">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={sw} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#3fd1c9"
        strokeWidth={sw}
        strokeDasharray={`${principalPct * circumference} ${circumference}`}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#f0b84f"
        strokeWidth={sw}
        strokeDasharray={`${(1 - principalPct) * circumference} ${circumference}`}
        strokeDashoffset={-principalPct * circumference}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
      <text x={cx} y={cy - 3} fill="#ffffff" fontSize={13} fontWeight={600} textAnchor="middle" className="font-mono">
        {total > 0 ? `${Math.round(principalPct * 100)}%` : "—"}
      </text>
      <text x={cx} y={cy + 12} fill="#93a3c4" fontSize={8} textAnchor="middle">
        {label}
      </text>
    </svg>
  );
}

// ---------- main component ----------

type Inputs = { price: number; down: number; rate: number; years: number; veteran: boolean };

export default function MortgageCalculator({ lang, t }: { lang: Lang; t: Dictionary["calculator"] }) {
  // The visitor's own numbers when they have just switched language
  const [start] = useState<Inputs>(
    () => keptState<Inputs>("calculator") ?? { price: 425000, down: 85000, rate: 6.5, years: 30, veteran: false },
  );
  const [price, setPrice] = useState(start.price);
  const [down, setDown] = useState(start.down);
  const [rate, setRate] = useState(start.rate);
  const [rateInput, setRateInput] = useState(String(start.rate));
  const [years, setYears] = useState(start.years);
  const [veteran, setVeteran] = useState(start.veteran);
  useKeepState("calculator", () => ({ price, down, rate, years, veteran }) satisfies Inputs);

  const clampedDown = Math.min(down, price);
  const principal = Math.max(price - clampedDown, 0);
  const rateInvalid = !isValidRate(parseFloat(rateInput));
  const monthly = useMemo(() => calcMonthlyPI(principal, rate, years), [principal, rate, years]);

  const downPct = price > 0 ? clampedDown / price : 0;
  const vaFee = vaFundingFeePct(downPct);
  const pmiApplies = !veteran && downPct < 0.2 && principal > 0;
  const pmiMonthly = pmiApplies ? (principal * 0.006) / 12 : 0;

  const schedule = useMemo(() => buildSchedule(principal, rate, years, monthly || 0), [principal, rate, years, monthly]);
  const totalInterest = schedule.length ? schedule[schedule.length - 1].cumInterest : 0;

  return (
    <div className="w-full max-w-[1040px] m-4 mx-auto bg-white rounded-[22px] shadow-[0_20px_50px_-25px_rgba(11,30,61,0.35)] border border-[#e2e7f1] grid grid-cols-1 md:grid-cols-[1.05fr_1fr] overflow-hidden">
      {/* ---- left: form ---- */}
      <div className="p-9 md:p-10 border-b md:border-b-0 md:border-r border-[#e2e7f1]">
        <div className="flex justify-between items-start gap-4 mb-1.5">
          <div>
            <span className="inline-block text-[11.5px] tracking-[0.14em] uppercase font-semibold text-[#085e6b] bg-[#e3f3f4] px-2.5 py-1 rounded-full mb-3">
              {t.badge}
            </span>
            <h3 className="font-serif font-medium text-[27px] leading-tight text-[#013BB6]">
              {t.title}
            </h3>
          </div>
          <div className="w-11 h-11 rounded-xl bg-[#013BB6ee] text-white flex items-center justify-center shrink-0">
            <BarChart3 size={22} />
          </div>
        </div>

        <p className="text-[#6b7690] text-sm leading-relaxed mt-2.5 mb-7">
          {t.intro}
        </p>

        <label className="block text-[13px] font-semibold text-[#013BB6] mb-4.5">
          <div className="flex justify-between mb-2.5">
            <span>{t.homePrice}</span>
            <output className="font-mono font-semibold text-[#013BB6]">{fmt(price)}</output>
          </div>
          <input
            type="range"
            min={150000}
            max={1500000}
            step={5000}
            value={price}
            onChange={(e) => setPrice(+e.target.value)}
            className="block w-full h-8 -my-2 accent-[#6507E9] cursor-pointer"
          />
        </label>

        <label className="block text-[13px] font-semibold text-[#013BB6] mb-5">
          <div className="flex justify-between mb-2.5">
            <span>{t.downPayment}</span>
            <output className="font-mono font-semibold text-[#013BB6]">{fmt(clampedDown)}</output>
          </div>
          <input
            type="range"
            min={0}
            max={price}
            step={5000}
            value={clampedDown}
            onChange={(e) => setDown(+e.target.value)}
            className="block w-full h-8 -my-2 accent-[#6507E9] cursor-pointer"
          />
        </label>

        <div className="grid grid-cols-2 gap-4 mb-1.5">
          <label className="block text-[13px] font-semibold text-[#013BB6]">
            {t.interestRate}
            <span className="block text-[11px] font-normal text-[#6b7690]">
              {t.sampleRate}
            </span>
            <input
              type="number"
              inputMode="decimal"
              step={0.125}
              min={RATE_MIN}
              max={RATE_MAX}
              value={rateInput}
              onChange={(e) => {
                setRateInput(e.target.value);
                const v = parseFloat(e.target.value);
                if (isValidRate(v)) setRate(v);
              }}
              onBlur={() => setRateInput(String(rate))}
              aria-invalid={rateInvalid}
              aria-describedby="rate-help"
              className="w-full mt-2 px-3 py-2.5 rounded-[10px] border border-[#e2e7f1] bg-[#f5f7fb] font-mono text-sm text-[#14213d] focus:outline-none focus:ring-2 focus:ring-[#0b7c8c] focus:bg-white"
            />
          </label>
          <label className="block text-[13px] font-semibold text-[#013BB6]">
            {t.loanTerm}
            <span className="block text-[11px] font-normal text-[#6b7690]">&nbsp;</span>
            <select
              value={years}
              onChange={(e) => setYears(+e.target.value)}
              className="w-full mt-2 px-3 py-2.5 rounded-[10px] border border-[#e2e7f1] bg-[#f5f7fb] font-medium text-sm text-[#14213d] focus:outline-none focus:ring-2 focus:ring-[#0b7c8c] focus:bg-white"
            >
              <option value={30}>{fill(t.years, { n: 30 })}</option>
              <option value={20}>{fill(t.years, { n: 20 })}</option>
              <option value={15}>{fill(t.years, { n: 15 })}</option>
            </select>
          </label>
        </div>
        <p
          id="rate-help"
          aria-live="polite"
          className={`text-[11.5px] ${rateInvalid ? "font-semibold text-red-700" : "text-[#6b7690]"}`}
        >
          {fill(t.rateHelp, { min: RATE_MIN, max: RATE_MAX })}
          {rateInvalid && ` ${fill(t.rateInvalid, { rate })}`}
        </p>

        <button
          type="button"
          aria-pressed={veteran}
          onClick={() => setVeteran((v) => !v)}
          className={`w-full flex items-center gap-2.5 text-left mt-4.5 px-3.5 py-3 rounded-xl border text-[13.5px] font-semibold transition-colors ${
            veteran
              ? "border-[#b8902e] bg-[#faf3e2] text-[#6b501c]"
              : "border-[#e2e7f1] bg-[#f5f7fb] text-[#14213d]"
          }`}
        >
          <span
            className={`w-[18px] h-[18px] rounded-[5px] border flex items-center justify-center shrink-0 ${
              veteran ? "bg-[#b8902e] border-[#b8902e] text-white" : "bg-white border-[#c7cee0]"
            }`}
          >
            {veteran && <Check size={14} />}
          </span>
          {t.veteran}
        </button>

        {veteran && (
          <p className="text-[12.5px] text-[#6b7690] leading-relaxed mt-2.5 pl-0.5">
            {t.vaNote}
            {principal > 0 &&
              ` ${fill(vaFee.first === vaFee.later ? t.vaFeeSame : t.vaFeeSplit, {
                fee: fmt((principal * vaFee.first) / 100),
                pct: vaFee.first,
                fee2: fmt((principal * vaFee.later) / 100),
                pct2: vaFee.later,
              })}`}
          </p>
        )}
      </div>

      {/* ---- right: results ---- */}
      <div className="p-9 md:p-10 bg-gradient-to-b from-[#013BB6] to-[#5c85df] text-white flex flex-col">
        <span className="inline-block w-fit text-[11.5px] tracking-[0.14em] uppercase font-semibold text-[#bfe6ea] bg-white/10 px-2.5 py-1 rounded-full mb-1.5">
          {t.estimatedPayment}
        </span>
        <strong className="font-mono text-[42px] font-semibold tracking-tight mt-1.5 mb-1">
          {fmt(monthly + pmiMonthly)}
        </strong>
        <span className="text-[12.5px] text-[#93a3c4] mb-5.5">
          {pmiApplies ? t.withPmi : t.withoutPmi}
        </span>

        <div className="flex flex-col gap-2.5 py-4 border-t border-b border-white/10 text-[13px] mb-5.5">
          <span className="flex justify-between text-[#b7c2dc]">
            {t.principalInterest} <b className="font-mono font-medium text-white">{fmt(monthly)}</b>
          </span>
          <span className={`flex justify-between text-[#b7c2dc] ${pmiApplies ? "" : "opacity-40"}`}>
            {t.estPmi} <b className="font-mono font-medium text-[#ffd479]">{fmt(pmiMonthly)}</b>
          </span>
          <span className="flex justify-between text-[#b7c2dc]">
            {t.loanAmount} <b className="font-mono font-medium text-white">{fmt(principal)}</b>
          </span>
          <span className="flex justify-between text-[#b7c2dc]">
            {t.downPayment} <b className="font-mono font-medium text-white">{fmt(clampedDown)}</b>
          </span>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 pb-2 mb-4.5">
          <h4 className="text-[11.5px] uppercase tracking-wider font-semibold text-[#93a3c4] mb-2.5">
            {t.balanceTitle}
          </h4>
          <AmortChart schedule={schedule} yearShort={t.yearShort} />
          <div className="flex gap-4 mt-2.5 text-xs text-[#b7c2dc]">
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-[#3fd1c9] inline-block" /> {t.remainingBalance}
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-[#f0b84f] inline-block" /> {t.cumulativeInterest}
            </span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 pb-2 mb-4.5">
          <h4 className="text-[11.5px] uppercase tracking-wider font-semibold text-[#93a3c4] mb-2.5">
            {t.lifetimeTitle}
          </h4>
          <div className="flex justify-center">
            <CostDoughnut principal={principal} totalInterest={totalInterest} label={t.principalLower} />
          </div>
          <div className="flex gap-4 mt-2.5 text-xs text-[#b7c2dc]">
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-[#3fd1c9] inline-block" /> {t.principal}
            </span>
            <span className="flex items-center gap-1.5">
              <i className="w-2 h-2 rounded-full bg-[#f0b84f] inline-block" /> {t.totalInterest}
            </span>
          </div>
        </div>

        <a
          href={localizePath("/contact", lang)}
          className="mt-auto flex items-center justify-center gap-2 bg-[#013BB6] hover:bg-[#2160e7] transition-colors text-white font-semibold text-[14.5px] px-4.5 py-3.5 rounded-xl"
        >
          {t.cta} <ArrowRight size={17} />
        </a>
        <small className="block text-center text-white text-[11px] leading-relaxed mt-3.5">
          {t.disclaimer}
        </small>
      </div>
    </div>
  );
}
