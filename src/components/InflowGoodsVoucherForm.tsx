"use client";

import {
  InflowGoodsVoucher,
  InflowGoodsVoucherInput,
} from "@/Interfaces/InflowGoodsVoucher";
import { SubmitButton } from "@/components/SubmitButton";
import { useGetInflowGoodsVoucherSources } from "@/query/inflowGoodsVoucher";
import { inflowGoodsVoucherSchema } from "@/schema";
import { sortEnglishFirst } from "@/lib/utils";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";

function getTodayDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

export function InflowGoodsVoucherForm({
  initialVoucher,
  submitLabel,
  isSubmitting,
  onSubmit,
}: {
  initialVoucher?: InflowGoodsVoucher;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (voucher: InflowGoodsVoucherInput) => void;
}) {
  const [source, setSource] = useState(initialVoucher?.source ?? "");
  const [date, setDate] = useState(initialVoucher?.date ?? getTodayDate());
  const [amount, setAmount] = useState(
    initialVoucher ? String(initialVoucher.amount) : ""
  );
  const [paidStatus, setPaidStatus] = useState<"PAID" | "NO-PAID">(
    initialVoucher?.paidStatus ?? "NO-PAID"
  );
  const [isNewSource, setIsNewSource] = useState(Boolean(initialVoucher));
  const {
    data: availableSources,
    isError: isSourcesError,
  } = useGetInflowGoodsVoucherSources();
  const sources = availableSources ? sortEnglishFirst(availableSources) : [];

  useEffect(() => {
    if (initialVoucher && availableSources?.includes(initialVoucher.source)) {
      setIsNewSource(false);
    }
  }, [availableSources, initialVoucher]);

  function toggleSourceField() {
    if (isNewSource && !sources.includes(source)) {
      setSource("");
    }
    setIsNewSource((current) => !current);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = inflowGoodsVoucherSchema.safeParse({
      source,
      date,
      amount: Number(amount),
      paidStatus,
    });

    if (!validation.success) {
      toast.error(validation.error.issues[0]?.message ?? "Invalid voucher");
      return;
    }

    onSubmit(validation.data);
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-zinc-50 py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto bg-white border border-zinc-200 shadow-md rounded-2xl p-6 space-y-6"
      >
        <h1 className="text-xl font-semibold text-red-600 border-b pb-2">
          {initialVoucher ? "Update Inflow Goods Voucher" : "New Inflow Goods Voucher"}
        </h1>

        <div>
          <label
            htmlFor="voucher-source"
            className="block font-medium text-zinc-700 mb-1"
          >
            Source <span className="text-red-500">*</span>
          </label>
          {isNewSource ? (
            <input
              id="voucher-source"
              type="text"
              value={source}
              onChange={(event) => setSource(event.target.value)}
              required
              maxLength={200}
              placeholder="Enter source"
              className="w-full text-zinc-800 border border-zinc-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          ) : (
            <select
              id="voucher-source"
              value={source}
              onChange={(event) => setSource(event.target.value)}
              required
              className="w-full text-zinc-800 border border-zinc-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select a source</option>
              {sources.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}
          {isSourcesError && (
            <p className="mt-1 text-sm text-red-600">
              Could not load existing sources. You can still add a new source.
            </p>
          )}
          <button
            type="button"
            onClick={toggleSourceField}
            className="mt-1 text-sm text-blue-600 hover:underline"
          >
            {isNewSource ? "Select from existing" : "+ Add new"}
          </button>
        </div>

        <div>
          <label
            htmlFor="voucher-date"
            className="block font-medium text-zinc-700 mb-1"
          >
            Voucher Date <span className="text-red-500">*</span>
          </label>
          <input
            id="voucher-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            className="w-full text-zinc-800 border border-zinc-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        <div>
          <label
            htmlFor="voucher-amount"
            className="block font-medium text-zinc-700 mb-1"
          >
            Amount <span className="text-red-500">*</span>
          </label>
          <input
            id="voucher-amount"
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            min="0"
            step="any"
            required
            placeholder="Enter amount"
            className="w-full text-zinc-800 border border-zinc-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>

        <div>
          <label
            htmlFor="voucher-paid-status"
            className="block font-medium text-zinc-700 mb-1"
          >
            Paid Status <span className="text-red-500">*</span>
          </label>
          <select
            id="voucher-paid-status"
            value={paidStatus}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "PAID" || value === "NO-PAID") {
                setPaidStatus(value);
              }
            }}
            className="w-full text-zinc-800 border border-zinc-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <option value="NO-PAID">NO-PAID</option>
            <option value="PAID">PAID</option>
          </select>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/main/inflow-goods-vouchers"
            className="px-6 py-2 text-center border border-zinc-300 text-zinc-700 rounded-md hover:bg-zinc-100 transition"
          >
            Cancel
          </Link>
          <SubmitButton
            isLoading={isSubmitting}
            className="w-full sm:w-auto"
          >
            {submitLabel}
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
