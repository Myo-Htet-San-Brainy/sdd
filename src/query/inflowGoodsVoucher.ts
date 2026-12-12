import {
  createInflowGoodsVoucher,
  deleteInflowGoodsVoucher,
  getInflowGoodsVoucher,
  getInflowGoodsVouchers,
  getInflowGoodsVoucherSources,
  updateInflowGoodsVoucher,
} from "@/services/inflowGoodsVoucher";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetInflowGoodsVouchers = () =>
  useQuery({
    queryFn: getInflowGoodsVouchers,
    queryKey: ["inflow-goods-vouchers"],
  });

export const useGetInflowGoodsVoucherSources = () =>
  useQuery({
    queryFn: getInflowGoodsVoucherSources,
    queryKey: ["inflow-goods-voucher-sources"],
  });

export const useGetInflowGoodsVoucher = ({
  voucherId,
}: {
  voucherId: string;
}) =>
  useQuery({
    queryFn: () => getInflowGoodsVoucher({ voucherId }),
    queryKey: ["inflow-goods-voucher", voucherId],
    enabled: Boolean(voucherId),
  });

export const useCreateInflowGoodsVoucherMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createInflowGoodsVoucher,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["inflow-goods-vouchers"] }),
  });
};

export const useUpdateInflowGoodsVoucherMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateInflowGoodsVoucher,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["inflow-goods-vouchers"] });
      queryClient.invalidateQueries({
        queryKey: ["inflow-goods-voucher", variables.voucherId],
      });
    },
  });
};

export const useDeleteInflowGoodsVoucherMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteInflowGoodsVoucher,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["inflow-goods-vouchers"] });
      queryClient.removeQueries({
        queryKey: ["inflow-goods-voucher", variables.voucherId],
      });
    },
  });
};
