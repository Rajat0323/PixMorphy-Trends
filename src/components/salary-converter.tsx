"use client";

import { useState } from "react";
import Link from "next/link";

export function SalaryConverter() {
  const [salary, setSalary] = useState("170750");
  const [rate, setRate] = useState("85");
  const annual = Number(salary) * Number(rate);
  const valid = Number(salary) > 0 && Number(rate) > 0 && Number.isFinite(annual);
  const money = new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  });

  return (
    <section className="mt-6 rounded-xl border border-[color:var(--border)] p-5">
      <h2 className="text-xl font-bold">US AI engineer salary in Indian rupees</h2>
      <p className="mt-2">At an illustrative ₹85 per dollar, the US starting range of $134,000 to $193,250 in Robert Half’s 2026 guide converts to about ₹1.14 to ₹1.64 crore a year before tax.</p>
      <p className="mt-2">The calculator starts at the guide’s midpoint of $170,750. The exchange rate is an example. Enter your own rate and annual pay below.</p>
      <div className="my-4 grid gap-3 sm:grid-cols-2">
        <label>Annual salary (USD)
          <input className="mt-1 block w-full rounded border bg-transparent p-2" type="number" min="0" step="any" value={salary} onChange={event => setSalary(event.target.value)} />
        </label>
        <label>Rupees per US dollar
          <input className="mt-1 block w-full rounded border bg-transparent p-2" type="number" min="0" step="any" value={rate} onChange={event => setRate(event.target.value)} />
        </label>
      </div>
      <output className="block break-words font-semibold" aria-live="polite">
        {valid ? money.format(annual) + " per year, or " + money.format(annual / 12) + " per month before tax" : "Enter a positive salary and exchange rate to calculate gross pay."}
      </output>
      {valid && (
        <p className="mt-2 text-sm">
          At ₹{Number(rate).toLocaleString("en-IN", { maximumFractionDigits: 6 })} per dollar, a change of ₹1 in the rate changes the annual conversion by {money.format(Number(salary))}. Your dollar salary stays the same.
        </p>
      )}
      <p className="mt-2">Currency conversion does not adjust for living costs, benefits or taxes. <Link className="underline" href="/blog/ai-engineer-salary-india-2026-real-journey">Compare the full job offers</Link>.</p>
    </section>
  );
}
