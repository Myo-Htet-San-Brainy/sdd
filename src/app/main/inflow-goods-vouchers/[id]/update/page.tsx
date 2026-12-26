"use client";

import { InflowGoodsVoucherForm } from "@/components/InflowGoodsVoucherForm";
import { MODULES_AND_PERMISSIONS } from "@/lib/constants";
import { hasPermission } from "@/lib/utils";
import {
  useGetInflowGoodsVoucher,
  useGetInflowGoodsVoucherSources,
  useUpdateInflowGoodsVoucherMutation,
} from "@/query/inflowGoodsVoucher";
import { useGetMyPermissions } from "@/query/miscellaneous";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function UpdateInflowGoodsVoucherPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const {
    data: myPermissions,
    isFetching: isFetchingPermissions,
    isError: isPermissionsError,
  } = useGetMyPermissions();
  const {
    data: voucher,
    isPending: isLoadingVoucher,
    isError,
  } = useGetInflowGoodsVoucher({ voucherId: id });
  const {
    data: availableSources,
    isFetching: isFetchingSources,
    isPending: isSourcesPending,
    isError: isSourcesError,
  } = useGetInflowGoodsVoucherSources();
  const { mutate, isPending: isUpdating } =
    useUpdateInflowGoodsVoucherMutation();

  if (isFetchingPermissions) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-zinc-50">
        <p className="text-zinc-600 animate-pulse">Checking permissions...</p>
      </div>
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
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_UPDATE.name
    )
  ) {
    return (
      <p className="mt-8 text-center text-red-700">
        You are not permitted to update inflow goods vouchers.
      </p>
    );
  }

  if (isLoadingVoucher) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-zinc-50">
        <p className="text-zinc-600 animate-pulse">Loading voucher...</p>
      </div>
    );
  }

  if (isError || !voucher) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex flex-col items-center justify-center gap-3 bg-zinc-50">
        <p className="text-red-700">Could not load this voucher.</p>
        <Link
          href="/main/inflow-goods-vouchers"
          className="text-blue-600 underline"
        >
          Back to vouchers
        </Link>
      </div>
    );
  }

  if (isFetchingSources || isSourcesPending) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-zinc-50">
        <p className="text-zinc-600 animate-pulse text-center">
          Preparing voucher form...
        </p>
      </div>
    );
  }

  if (isSourcesError) {
    return (
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center bg-zinc-50">
        <p className="text-red-600 text-center text-lg font-medium">
          Failed to load voucher sources.
        </p>
      </div>
    );
  }

  return (
    <InflowGoodsVoucherForm
      key={voucher._id}
      initialVoucher={voucher}
      availableSources={availableSources ?? []}
      submitLabel="Update Voucher"
      isSubmitting={isUpdating}
      onSubmit={(payload) =>
        mutate(
          { voucherId: voucher._id, payload },
          {
            onSuccess: () => {
              toast.success("Voucher updated.");
              router.push("/main/inflow-goods-vouchers");
            },
            onError: () => toast.error("Could not update the voucher."),
          }
        )
      }
    />
  );
}
