import {db} from "../../db";
import {books} from "../../db/schema";
import {eq} from "drizzle-orm";

export default defineEventHandler(async (event) => {
  if (!event.context.user) {
    throw createError({ statusCode: 401, message: "未登录" });
  }

  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);

  const existing = db.select().from(books).where(eq(books.id, id)).get();
  if (!existing) {
    throw createError({ statusCode: 404, message: "图书不存在" });
  }

  return db
      .update(books)
      .set({...body, updatedAt: new Date().toISOString()})
      .where(eq(books.id, id))
      .returning()
      .get();
});
