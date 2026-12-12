import { z } from "zod";

export const productSchema = z.object({
  type: z
    .array(
      z.object({
        value: z.string().min(1, "Each type must have at least 1 character"),
      })
    )
    .min(1, "At least one type is required"),
  brand: z.string(),
  source: z.string().min(1, "Source is required"),
  location: z.string().min(1, "Location is required"),
  noOfItemsInStock: z.number().int().min(0),
  buyingPrice: z.number().min(0),
  sellingPrice: z.number().min(0),
  description: z.string(),
  lowStockThreshold: z.number().int().min(0),
});

// 🧠 Schema
export const userSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(3, "Password must be at least 3 characters"),
  role: z.string().min(1, "Role is required"),
  address: z.string().min(1, "Address is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  isActive: z
    .string()
    .min(1, "Active status is required")
    .transform((val) => val === "true"),
  commissionRate: z.number().min(0),
});

export const inflowGoodsVoucherSchema = z.object({
  source: z
    .string()
    .trim()
    .min(1, "Source is required")
    .max(200, "Source must be 200 characters or fewer"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid voucher date")
    .refine((value) => {
      const date = new Date(`${value}T00:00:00.000Z`);
      return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
      );
    }, "Enter a valid voucher date"),
  amount: z.number().finite().min(0, "Amount must be zero or greater"),
  paidStatus: z.enum(["PAID", "NO-PAID"]),
});

export const updateInflowGoodsVoucherSchema =
  inflowGoodsVoucherSchema.partial();
