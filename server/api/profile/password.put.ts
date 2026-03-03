import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, verifyPassword } from "../../utils/password";

export default defineEventHandler(async (event) => {
  if (!event.context.user) {
    throw createError({ statusCode: 401, message: "未登录" });
  }

  const { oldPassword, newPassword } = await readBody(event);
  if (!oldPassword || !newPassword) {
    throw createError({ statusCode: 400, message: "旧密码和新密码不能为空" });
  }

  const user = await db.select().from(users).where(eq(users.id, event.context.user.userId)).get();
  if (!user || !verifyPassword(oldPassword, user.password)) {
    throw createError({ statusCode: 400, message: "旧密码错误" });
  }

  await db
    .update(users)
    .set({ password: hashPassword(newPassword), updatedAt: new Date().toISOString() })
    .where(eq(users.id, event.context.user.userId));

  return { success: true };
});
