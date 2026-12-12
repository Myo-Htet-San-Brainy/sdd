import { NextRequest, NextResponse } from "next/server";
import {
  deleteInflowGoodsVoucher,
  getInflowGoodsVoucherById,
  updateInflowGoodsVoucher,
} from "@/db/inflowGoodsVoucher";
import { MODULES_AND_PERMISSIONS } from "@/lib/constants";
import { verifyAnyPermission, verifyPermission } from "@/lib/serverUtils";
import { updateInflowGoodsVoucherSchema } from "@/schema";
import { ObjectId } from "mongodb";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteContext) {
  try {
    const { INFLOW_GOODS_VOUCHER } = MODULES_AND_PERMISSIONS;
    const permissionCheck = await verifyAnyPermission([
      INFLOW_GOODS_VOUCHER.PERMISSION_READ.name,
      INFLOW_GOODS_VOUCHER.PERMISSION_UPDATE.name,
    ]);
    if (!permissionCheck.ok) {
      return NextResponse.json(
        { error: permissionCheck.message },
        { status: permissionCheck.status }
      );
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid voucher ID" }, { status: 400 });
    }

    const voucher = await getInflowGoodsVoucherById(id);
    if (!voucher) {
      return NextResponse.json({ error: "Voucher not found" }, { status: 404 });
    }

    return NextResponse.json(
      { voucher: { ...voucher, _id: voucher._id.toString() } },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get inflow goods voucher error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: RouteContext) {
  try {
    const permissionCheck = await verifyPermission(
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_UPDATE.name
    );
    if (!permissionCheck.ok) {
      return NextResponse.json(
        { error: permissionCheck.message },
        { status: permissionCheck.status }
      );
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid voucher ID" }, { status: 400 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const validation = updateInflowGoodsVoucherSchema.safeParse(body);
    if (!validation.success || Object.keys(validation.data ?? {}).length === 0) {
      return NextResponse.json(
        {
          error:
            validation.success
              ? "At least one voucher field is required"
              : validation.error.issues[0]?.message ?? "Invalid voucher",
        },
        { status: 400 }
      );
    }

    const result = await updateInflowGoodsVoucher(id, validation.data);
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Voucher not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Voucher updated" }, { status: 200 });
  } catch (error) {
    console.error("Update inflow goods voucher error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  try {
    const permissionCheck = await verifyPermission(
      MODULES_AND_PERMISSIONS.INFLOW_GOODS_VOUCHER.PERMISSION_DELETE.name
    );
    if (!permissionCheck.ok) {
      return NextResponse.json(
        { error: permissionCheck.message },
        { status: permissionCheck.status }
      );
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid voucher ID" }, { status: 400 });
    }

    const result = await deleteInflowGoodsVoucher(id);
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Voucher not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Voucher deleted" }, { status: 200 });
  } catch (error) {
    console.error("Delete inflow goods voucher error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
