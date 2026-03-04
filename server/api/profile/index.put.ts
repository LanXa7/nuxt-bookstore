import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  if (!event.context.user) {
    throw createError({ statusCode: 401, message: "未登录" });
  }

  const { username, avatar } = await readBody(event);
  const update: Record<string, string> = { updatedAt: new Date().toISOString() };
  if (username !== undefined) update.username = username;
  if (avatar !== undefined) update.avatar = avatar;

  const user = db
      .update(users)
      .set(update)
      .where(eq(users.id, event.context.user.userId))
      .returning()
      .get();

  return { id: user.id, username: user.username, email: user.email, avatar: user.avatar };
});
