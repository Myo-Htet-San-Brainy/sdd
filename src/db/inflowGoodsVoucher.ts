import { getCollection } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { InflowGoodsVoucherInput } from "@/Interfaces/InflowGoodsVoucher";

export async function getAllInflowGoodsVouchers() {
  const collection = await getCollection("inflowGoodsVoucher");
  return collection.find({}).sort({ date: -1, _id: -1 }).toArray();
}

export async function getAllInflowGoodsVoucherSources() {
  const collection = await getCollection("inflowGoodsVoucher");
  return collection.distinct("source");
}

export async function getInflowGoodsVoucherById(id: string) {
  const collection = await getCollection("inflowGoodsVoucher");
  return collection.findOne({ _id: new ObjectId(id) });
}

export async function createInflowGoodsVoucher(
  voucher: InflowGoodsVoucherInput
) {
  const collection = await getCollection("inflowGoodsVoucher");
  return collection.insertOne(voucher);
}

export async function updateInflowGoodsVoucher(
  id: string,
  voucher: Partial<InflowGoodsVoucherInput>
) {
  const collection = await getCollection("inflowGoodsVoucher");
  return collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: voucher }
  );
}

export async function deleteInflowGoodsVoucher(id: string) {
  const collection = await getCollection("inflowGoodsVoucher");
  return collection.deleteOne({ _id: new ObjectId(id) });
}
