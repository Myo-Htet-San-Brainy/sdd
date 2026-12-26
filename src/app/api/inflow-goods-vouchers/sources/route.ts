import { NextResponse } from "next/server";
import { getAllInflowGoodsVoucherSources } from "@/db/inflowGoodsVoucher";
import { MODULES_AND_PERMISSIONS } from "@/lib/constants";
import { verifyAnyPermission } from "@/lib/serverUtils";

export async function GET() {
  try {
    const { INFLOW_GOODS_VOUCHER } = MODULES_AND_PERMISSIONS;
    const permissionCheck = await verifyAnyPermission([
      INFLOW_GOODS_VOUCHER.PERMISSION_READ.name,
      INFLOW_GOODS_VOUCHER.PERMISSION_CREATE.name,
      INFLOW_GOODS_VOUCHER.PERMISSION_UPDATE.name,
    ]);
    if (!permissionCheck.ok) {
      return NextResponse.json(
        { error: permissionCheck.message },
        { status: permissionCheck.status }
      );
    }

    const values = await getAllInflowGoodsVoucherSources();
    const sources = values.filter(
      (value): value is string => typeof value === "string"
    );
    return NextResponse.json({ sources }, { status: 200 });
  } catch (error) {
    console.error("Get inflow goods voucher sources error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
