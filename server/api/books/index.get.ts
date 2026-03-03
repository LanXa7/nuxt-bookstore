import { db } from "../../db";
import { books } from "../../db/schema";
import { like, or, count } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  if (!event.context.user) {
    throw createError({ statusCode: 401, message: "未登录" });
  }

  const query = getQuery(event);
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = Math.max(1, Math.min(100, Number(query.pageSize) || 10));
  const search = (query.search as string) || "";

  const where = search
    ? or(like(books.title, `%${search}%`), like(books.author, `%${search}%`), like(books.isbn, `%${search}%`))
    : undefined;

  const result = await db.select({ total: count() }).from(books).where(where);
  const total = result[0]?.total ?? 0;
  const items = await db
    .select()
    .from(books)
    .where(where)
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  return { items, total, page, pageSize };
});
