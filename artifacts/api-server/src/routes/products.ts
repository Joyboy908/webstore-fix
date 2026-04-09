import { Router, type IRouter } from "express";
import { eq, ilike, sql } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import {
  GetProductsQueryParams,
  GetProductParams,
  GetProductResponse,
  GetProductsResponse,
  GetFeaturedProductsResponse,
  GetProductCategoriesResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products", async (req, res): Promise<void> => {
  const query = GetProductsQueryParams.safeParse(req.query);

  let dbQuery = db.select().from(productsTable).$dynamic();

  if (query.success) {
    if (query.data.category) {
      dbQuery = dbQuery.where(eq(productsTable.category, query.data.category));
    } else if (query.data.search) {
      dbQuery = dbQuery.where(ilike(productsTable.name, `%${query.data.search}%`));
    }
  }

  const products = await dbQuery.orderBy(productsTable.id);

  const mapped = products.map((p) => ({
    ...p,
    price: parseFloat(p.price),
  }));

  res.json(GetProductsResponse.parse(mapped));
});

router.get("/products/featured", async (_req, res): Promise<void> => {
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.featured, true))
    .orderBy(productsTable.id);

  const mapped = products.map((p) => ({
    ...p,
    price: parseFloat(p.price),
  }));

  res.json(GetFeaturedProductsResponse.parse(mapped));
});

router.get("/products/categories", async (_req, res): Promise<void> => {
  const rows = await db
    .selectDistinct({ category: productsTable.category })
    .from(productsTable)
    .orderBy(productsTable.category);

  const categories = rows.map((r) => r.category);
  res.json(GetProductCategoriesResponse.parse(categories));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetProductParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, params.data.id));

  if (!product) {
    res.status(404).json({ error: "Produk tidak ditemukan" });
    return;
  }

  res.json(GetProductResponse.parse({ ...product, price: parseFloat(product.price) }));
});

export default router;
