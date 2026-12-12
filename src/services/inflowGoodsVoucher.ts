import {
  InflowGoodsVoucher,
  InflowGoodsVoucherInput,
} from "@/Interfaces/InflowGoodsVoucher";
import axios from "axios";

export async function getInflowGoodsVouchers(): Promise<
  InflowGoodsVoucher[]
> {
  const response = await axios.get("/api/inflow-goods-vouchers");
  return response.data.vouchers;
}

export async function getInflowGoodsVoucherSources(): Promise<string[]> {
  const response = await axios.get("/api/inflow-goods-vouchers/sources");
  return response.data.sources;
}

export async function getInflowGoodsVoucher({
  voucherId,
}: {
  voucherId: string;
}): Promise<InflowGoodsVoucher> {
  const response = await axios.get(
    `/api/inflow-goods-vouchers/${voucherId}`
  );
  return response.data.voucher;
}

export async function createInflowGoodsVoucher(
  payload: InflowGoodsVoucherInput
): Promise<void> {
  await axios.post("/api/inflow-goods-vouchers", payload);
}

export async function updateInflowGoodsVoucher({
  voucherId,
  payload,
}: {
  voucherId: string;
  payload: InflowGoodsVoucherInput;
}): Promise<void> {
  await axios.patch(`/api/inflow-goods-vouchers/${voucherId}`, payload);
}

export async function deleteInflowGoodsVoucher({
  voucherId,
}: {
  voucherId: string;
}): Promise<void> {
  await axios.delete(`/api/inflow-goods-vouchers/${voucherId}`);
}
