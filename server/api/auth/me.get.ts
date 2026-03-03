import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const user = event.context.user;
  if (!user) {
    throw createError({ statusCode: 401, message: "未登录" });
  }

  const dbUser = await db.select().from(users).where(eq(users.id, user.userId)).get();
  if (!dbUser) {
    throw createError({ statusCode: 404, message: "用户不存在" });
  }

  return { id: dbUser.id, username: dbUser.username, email: dbUser.email, avatar: dbUser.avatar };
});
