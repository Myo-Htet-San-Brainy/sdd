export type InflowGoodsVoucherPaidStatus = "PAID" | "NO-PAID";

export interface InflowGoodsVoucher {
  _id: string;
  source: string;
  date: string;
  amount: number;
  paidStatus: InflowGoodsVoucherPaidStatus;
}

export type InflowGoodsVoucherInput = Pick<
  InflowGoodsVoucher,
  "source" | "date" | "amount" | "paidStatus"
>;
