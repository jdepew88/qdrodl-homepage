"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How long does the QDRO process take?",
    a: "Typically 2-4 weeks from start to finish, depending on plan complexity and court requirements.",
  },
  {
    q: "Do I need a QDRO for all retirement accounts?",
    a: "QDROs are required for employer-sponsored plans like 401(k)s and pensions. IRAs can be divided through the divorce decree.",
  },
  {
    q: "What is a joinder, and when is it required?",
    a: "A joinder is a pleading that asks the court to make the retirement plan a party to your dissolution case. Some plan administrators require it before they will review a draft domestic relations order or a filed order. Others do not. Whether you need one depends on your specific plan's rules and sometimes local court practice—not on whether you use QDROdl.",
  },
  {
    q: "Does QDROdl prepare joinders for every case?",
    a: "No. We prepare joinders only when your plan administrator or procedure requires the plan to be joined to the case. It is not a default add-on. If a joinder applies to your matter, we explain how it fits in the timeline, what we need from you, and how it is priced—after we know your plan and county.",
  },
  {
    q: "What happens if the plan administrator rejects the QDRO?",
    a: "We work with the plan administrator to address any issues and revise the QDRO at no additional cost.",
  },
  {
    q: "Can a QDRO be modified after approval?",
    a: "QDROs can only be modified in limited circumstances. It's crucial to get it right the first time.",
  },
  {
    q: "Do you handle federal government retirement (FERS, CSRS, TSP)?",
    a: "No. QDROdl focuses on ERISA-style domestic relations orders for the California and related plans we list. Federal civilian and uniformed retirement (FERS, CSRS, TSP) generally is not handled with the same \u201cQDRO\u201d framework. For the Thrift Savings Plan, division usually involves a Court Order Acceptable for Processing (COAP)—a distinct document and process from a QDRO. If you need federal retirement division, work with counsel familiar with COAP and OPM/TSP rules.",
  },
  {
    q: "Is there a discount if I need more than one plan order?",
    a: "Yes. The first qualifying plan order is $595. Each additional plan order for the same matter is $100 off ($495 each), when you prepare another order through QDROdl for that case. Scope is confirmed at intake before payment.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl">
      {FAQS.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className="border-b border-ink/10">
            <button
              type="button"
              onClick={() => setOpen(on ? null : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-display text-base font-semibold text-ink md:text-lg">
                {f.q}
              </span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg transition-all duration-300 ${
                  on
                    ? "rotate-45 bg-accent text-white"
                    : "bg-ice-100 text-ink-muted"
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="overflow-hidden pb-5 pr-14 text-sm leading-relaxed text-ink-muted">
                {f.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
