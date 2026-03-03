import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword } from "../../utils/password";

export default defineEventHandler(async (event) => {
  const { email, newPassword } = await readBody(event);

  if (!email || !newPassword) {
    throw createError({ statusCode: 400, message: "邮箱和新密码不能为空" });
  }

  const user = await db.select().from(users).where(eq(users.email, email)).get();
  if (!user) {
    throw createError({ statusCode: 404, message: "该邮箱未注册" });
  }

  await db
    .update(users)
    .set({ password: hashPassword(newPassword), updatedAt: new Date().toISOString() })
    .where(eq(users.email, email));

  return { success: true };
});
