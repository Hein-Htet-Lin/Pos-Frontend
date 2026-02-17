import { z } from 'zod';

/** * 1. Enums & Shared Schemas
 * Prisma Schema ထဲကအတိုင်း တိကျတဲ့ status တွေ သတ်မှတ်ထားပါတယ်
 */
export const TableStatusEnum = z.enum(["AVAILABLE", "OCCUPIED", "RESERVED", "CLEANING"]);
export const OrderStatusEnum = z.enum(["OPEN", "PAID", "CANCELLED"]);
export const ItemStatusEnum = z.enum(["PENDING", "COOKING", "READY", "SERVED"]);

/** * 2. Category Schemas
 */
export const CategorySchema = z.object({
  id: z.number().int(),
  name: z.string().min(1, "Category name is required"),
});

export const CreateCategorySchema = CategorySchema.omit({ id: true });
export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>;
export type Category = z.infer<typeof CategorySchema>;

/** * 3. Product Schemas
 */
export const ProductSchema = z.object({
  id: z.number().int(),
  name: z.string().min(1, "Product Name is required"),
  price: z.number().min(0),
  categoryId: z.number().int(),
});

export const CreateProductSchema = ProductSchema.omit({ id: true });
export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type Product = z.infer<typeof ProductSchema>;

/** * 4. Table Schemas
 */
export const TableSchema = z.object({
  id: z.number().int(),
  tableNumber: z.string().min(1, "Table number is required"),
  status: TableStatusEnum.default("AVAILABLE"),
  capacity: z.number().int().min(1).default(4),
});

export const CreateTableSchema = TableSchema.omit({ id: true });
export const UpdateTableSchema = TableSchema.partial();

export type Table = z.infer<typeof TableSchema>;
export type CreateTableInput = z.infer<typeof CreateTableSchema>;

/** * 5. Order & OrderItem Schemas
 */
export const OrderItemInputSchema = z.object({
  productId: z.number().int().min(1),
  quantity: z.number().int().min(1),
  notes: z.string().optional().nullable(),
});

export const CreateOrderSchema = z.object({
  tableId: z.number().int().min(1),
  userId: z.number().int().min(1),
  items: z.array(OrderItemInputSchema).min(1, "At least one item is required"),
});

export type OrderItemInput = z.infer<typeof OrderItemInputSchema>;
export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;