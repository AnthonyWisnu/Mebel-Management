"use client";

import { FileSpreadsheet } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { defaultDate, Field, getMonthRange, ModeButton, months } from "./report-filter-controls";

type ReportFilterCardProps = {
  defaultMonth: number;
  defaultYear: number;
  href: string;
  label: string;
  years: number[];
};

export function ReportFilterCard(props: ReportFilterCardProps) {
  const [mode, setMode] = useState("month");
  const [month, setMonth] = useState(props.defaultMonth);
  const [year, setYear] = useState(props.defaultYear);
  const [rangeStart, setRangeStart] = useState(defaultDate(props.defaultYear, props.defaultMonth, 1));
  const [rangeEnd, setRangeEnd] = useState(defaultDate(props.defaultYear, props.defaultMonth, 15));
  const monthRange = getMonthRange(year, month);
  const startDate = mode === "month" ? monthRange.startDate : rangeStart;
  const endDate = mode === "month" ? monthRange.endDate : rangeEnd;

  function changeRangeStart(value: string) {
    setRangeStart(value);
    if (rangeEnd < value) setRangeEnd(value);
  }

  return (
    <form action={props.href} className="rounded-xl border border-border bg-[--surface] p-5 shadow-[var(--shadow-sm)]">
      <input name="mode" type="hidden" value={mode} />
      <input name="startDate" type="hidden" value={startDate} />
      <input name="endDate" type="hidden" value={endDate} />
      <FileSpreadsheet className="mb-3 size-5 text-[--text-muted]" aria-hidden="true" />
      <h3 className="text-sm font-semibold text-[--text-primary]">{props.label}</h3>
      <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-[--surface-muted] p-1">
        <ModeButton active={mode === "month"} onClick={() => setMode("month")}>
          Periode Bulanan
        </ModeButton>
        <ModeButton active={mode === "range"} onClick={() => setMode("range")}>
          Rentang Tanggal
        </ModeButton>
      </div>
      <div className="relative mt-3 min-h-[68px]">
        <div className={mode === "month" ? "visible grid grid-cols-2 gap-3" : "invisible absolute inset-0 grid grid-cols-2 gap-3"}>
          <Field label="Bulan">
            <select
              className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
              onChange={(event) => setMonth(Number(event.target.value))}
              value={month}
            >
              {months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}
            </select>
          </Field>
          <Field label="Tahun">
            <select
              className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
              onChange={(event) => setYear(Number(event.target.value))}
              value={year}
            >
              {props.years.map((year) => <option key={year} value={year}>{year}</option>)}
            </select>
          </Field>
        </div>
        <div className={mode === "range" ? "visible grid grid-cols-2 gap-3" : "invisible absolute inset-0 grid grid-cols-2 gap-3"}>
          <Field label="Dari Tanggal">
            <input
              className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
              onChange={(event) => changeRangeStart(event.target.value)}
              type="date"
              value={rangeStart}
            />
          </Field>
          <Field label="Sampai Tanggal">
            <input
              className="h-10 w-full rounded-lg border border-input bg-white px-3 text-sm"
              min={rangeStart}
              onChange={(event) => setRangeEnd(event.target.value)}
              type="date"
              value={rangeEnd}
            />
          </Field>
        </div>
      </div>
      <Button className="mt-4 w-full" type="submit" variant="outline">
        Export Excel
      </Button>
    </form>
  );
}
