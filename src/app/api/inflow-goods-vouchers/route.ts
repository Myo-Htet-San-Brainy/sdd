import { NextRequest, NextResponse } from "next/server";
import {
  createInflowGoodsVoucher,
  getAllInflowGoodsVouchers,
} from "@/db/inflowGoodsVoucher";
import { MODULES_AND_PERMISSIONS } from "@/lib/constants";
import { verifyPermission } from "@/lib/serverUtils";
import { inflowGoodsVoucherSchema } from "@/schema";

export async function GET() {
  try {
    const permissionCheck = await verifyPermission(
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_READ.name
    );
    if (!permissionCheck.ok) {
      return NextResponse.json(
        { error: permissionCheck.message },
        { status: permissionCheck.status }
      );
    }

    const vouchers = await getAllInflowGoodsVouchers();
    return NextResponse.json(
      {
        vouchers: vouchers.map((voucher) => ({
          ...voucher,
          _id: voucher._id.toString(),
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get inflow goods vouchers error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const permissionCheck = await verifyPermission(
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_CREATE.name
    );
    if (!permissionCheck.ok) {
      return NextResponse.json(
        { error: permissionCheck.message },
        { status: permissionCheck.status }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const validation = inflowGoodsVoucherSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message ?? "Invalid voucher" },
        { status: 400 }
      );
    }

    const result = await createInflowGoodsVoucher(validation.data);
    return NextResponse.json(
      { voucherId: result.insertedId.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create inflow goods voucher error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
