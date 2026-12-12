"use client";

import { MODULES_AND_PERMISSIONS } from "@/lib/constants";
import { hasPermission } from "@/lib/utils";
import { useGetMyPermissions } from "@/query/miscellaneous";
import { useDeleteInflowGoodsVoucherMutation, useGetInflowGoodsVouchers } from "@/query/inflowGoodsVoucher";
import { format, parseISO } from "date-fns";
import Link from "next/link";
import toast from "react-hot-toast";

export default function InflowGoodsVouchersPage() {
  const {
    data: myPermissions,
    isFetching: isFetchingPermissions,
    isError: isPermissionsError,
  } = useGetMyPermissions();
  const {
    data: vouchers,
    isPending,
    isError,
  } = useGetInflowGoodsVouchers();
  const { mutate: deleteVoucher, isPending: isDeleting } =
    useDeleteInflowGoodsVoucherMutation();
  const canCreate = hasPermission(
    myPermissions ?? [],
    MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_CREATE.name
  );
  const canUpdate = hasPermission(
    myPermissions ?? [],
    MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_UPDATE.name
  );
  const canDelete = hasPermission(
    myPermissions ?? [],
    MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_DELETE.name
  );

  function handleDelete(voucherId: string) {
    if (!window.confirm("Delete this inflow goods voucher?")) {
      return;
    }

    deleteVoucher(
      { voucherId },
      {
        onSuccess: () => toast.success("Voucher deleted."),
        onError: () => toast.error("Could not delete the voucher."),
      }
    );
  }

  if (isFetchingPermissions) {
    return (
      <p className="mt-8 text-center text-zinc-600 animate-pulse">
        Checking permissions...
      </p>
    );
  }

  if (isPermissionsError) {
    return (
      <p className="mt-8 text-center text-red-700">
        Could not check your permissions.
      </p>
    );
  }

  if (
    !hasPermission(
      myPermissions ?? [],
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_READ.name
    )
  ) {
    return (
      <p className="mt-8 text-center text-red-700">
        You are not permitted to view inflow goods vouchers.
      </p>
    );
  }

  return (
    <section className="min-h-[calc(100vh-72px)] bg-zinc-50 px-6 py-8 mx-auto">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-zinc-800">
          Inflow Goods Vouchers
        </h1>
        {canCreate && (
          <Link
            href="/main/inflow-goods-vouchers/create"
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
          >
            Create Voucher
          </Link>
        )}
      </div>

      {isPending ? (
        <p className="mt-8 text-center text-zinc-600 animate-pulse">
          Loading vouchers...
        </p>
      ) : isError ? (
        <p className="mt-8 text-center text-red-700">
          Could not load inflow goods vouchers.
        </p>
      ) : vouchers?.length === 0 ? (
        <p className="mt-8 text-center text-zinc-500">
          No inflow goods vouchers recorded yet.
        </p>
      ) : (
        <div className="space-y-4">
          {vouchers?.map((voucher) => (
            <article
              key={voucher._id}
              className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-800">
                    {voucher.source}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Voucher date:{" "}
                    {format(parseISO(voucher.date), "dd MMM yyyy")}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Amount: {voucher.amount.toLocaleString()}
                  </p>
                  <span
                    className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      voucher.paidStatus === "PAID"
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {voucher.paidStatus}
                  </span>
                </div>

                {(canUpdate || canDelete) && (
                  <div className="flex gap-4">
                    {canUpdate && (
                      <Link
                        href={`/main/inflow-goods-vouchers/${voucher._id}/update`}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </Link>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => handleDelete(voucher._id)}
                        className="text-red-700 hover:underline disabled:opacity-50"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
