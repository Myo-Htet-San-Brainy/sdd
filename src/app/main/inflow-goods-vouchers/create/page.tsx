"use client";

import { InflowGoodsVoucherForm } from "@/components/InflowGoodsVoucherForm";
import { MODULES_AND_PERMISSIONS } from "@/lib/constants";
import { hasPermission } from "@/lib/utils";
import { useGetMyPermissions } from "@/query/miscellaneous";
import {
  useCreateInflowGoodsVoucherMutation,
  useGetInflowGoodsVoucherSources,
} from "@/query/inflowGoodsVoucher";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function CreateInflowGoodsVoucherPage() {
  const router = useRouter();
  const {
    data: myPermissions,
    isFetching: isFetchingPermissions,
    isError: isPermissionsError,
  } = useGetMyPermissions();
  const {
    data: availableSources,
    isFetching: isFetchingSources,
    isPending: isSourcesPending,
    isError: isSourcesError,
  } = useGetInflowGoodsVoucherSources();
  const { mutate, isPending } = useCreateInflowGoodsVoucherMutation();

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
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_CREATE.name
    )
  ) {
    return (
      <p className="mt-8 text-center text-red-700">
        You are not permitted to create inflow goods vouchers.
      </p>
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
      availableSources={availableSources ?? []}
      submitLabel="Create Voucher"
      isSubmitting={isPending}
      onSubmit={(payload) =>
        mutate(payload, {
          onSuccess: () => {
            toast.success("Voucher created.");
            router.push("/main/inflow-goods-vouchers");
          },
          onError: () => toast.error("Could not create the voucher."),
        })
      }
    />
  );
}
