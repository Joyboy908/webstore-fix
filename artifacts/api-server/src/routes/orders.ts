import { Router, type IRouter } from "express";
import { eq, count, sum, desc } from "drizzle-orm";
import { db, ordersTable, orderItemsTable, productsTable } from "@workspace/db";
import {
  CreateOrderBody,
  GetOrderParams,
  GetOrderResponse,
  GetOrdersResponse,
  GetOrderSummaryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

async function fetchOrderWithItems(orderId: number) {
  const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, orderId));
  if (!order) return null;

  const items = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, orderId));

  return {
    ...order,
    total: parseFloat(order.total),
    items: items.map((item) => ({
      ...item,
      price: parseFloat(item.price),
    })),
  };
}

router.get("/orders", async (_req, res): Promise<void> => {
  const orders = await db.select().from(ordersTable).orderBy(desc(ordersTable.createdAt));

  const result = await Promise.all(orders.map((o) => fetchOrderWithItems(o.id)));
  const filtered = result.filter(Boolean);

  res.json(GetOrdersResponse.parse(filtered));
});

router.get("/orders/summary", async (_req, res): Promise<void> => {
  const [totals] = await db
    .select({ total: count(), revenue: sum(ordersTable.total) })
    .from(ordersTable);

  const [pending] = await db
    .select({ count: count() })
    .from(ordersTable)
    .where(eq(ordersTable.status, "pending"));

  const recentOrderRows = await db
    .select()
    .from(ordersTable)
    .orderBy(desc(ordersTable.createdAt))
    .limit(5);

  const recentOrders = await Promise.all(recentOrderRows.map((o) => fetchOrderWithItems(o.id)));
  const recentFiltered = recentOrders.filter(Boolean);

  res.json(
    GetOrderSummaryResponse.parse({
      totalOrders: totals.total,
      totalRevenue: parseFloat(totals.revenue ?? "0"),
      pendingOrders: pending.count,
      recentOrders: recentFiltered,
    }),
  );
});

router.get("/orders/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetOrderParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const order = await fetchOrderWithItems(params.data.id);
  if (!order) {
    res.status(404).json({ error: "Pesanan tidak ditemukan" });
    return;
  }

  res.json(GetOrderResponse.parse(order));
});

router.post("/orders", async (req, res): Promise<void> => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { customerName, customerEmail, customerPhone, customerAddress, items } = parsed.data;

  let total = 0;
  const itemDetails: { productId: number; productName: string; quantity: number; price: number }[] = [];

  for (const item of items) {
    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, item.productId));

    if (!product) {
      res.status(400).json({ error: `Produk dengan id ${item.productId} tidak ditemukan` });
      return;
    }

    const price = parseFloat(product.price);
    total += price * item.quantity;
    itemDetails.push({
      productId: product.id,
      productName: product.name,
      quantity: item.quantity,
      price,
    });
  }

  const [newOrder] = await db
    .insert(ordersTable)
    .values({
      customerName,
      customerEmail,
      customerPhone: customerPhone ?? null,
      customerAddress: customerAddress ?? null,
      total: total.toString(),
      status: "pending",
    })
    .returning();

  for (const item of itemDetails) {
    await db.insert(orderItemsTable).values({
      orderId: newOrder.id,
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      price: item.price.toString(),
    });
  }

  const order = await fetchOrderWithItems(newOrder.id);
  res.status(201).json(GetOrderResponse.parse(order));
});

export default router;
