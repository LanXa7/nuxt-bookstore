import { db } from "../../db";
import { books } from "../../db/schema";

export default defineEventHandler(async (event) => {
  if (!event.context.user) {
    throw createError({ statusCode: 401, message: "未登录" });
  }

  const body = await readBody(event);
  if (!body.title || !body.author || !body.isbn) {
    throw createError({ statusCode: 400, message: "书名、作者、ISBN 不能为空" });
  }

  const now = new Date().toISOString();
  const book = await db
    .insert(books)
    .values({ ...body, createdAt: now, updatedAt: now })
    .returning()
    .get();

  return book;
});
