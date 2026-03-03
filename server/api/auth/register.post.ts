import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { signToken } from "../../utils/jwt";
import { hashPassword } from "../../utils/password";

export default defineEventHandler(async (event) => {
  const { username, email, password } = await readBody(event);

  if (!username || !email || !password) {
    throw createError({ statusCode: 400, message: "所有字段不能为空" });
  }

  const existing = await db.select().from(users).where(eq(users.email, email)).get();
  if (existing) {
    throw createError({ statusCode: 409, message: "该邮箱已被注册" });
  }

  const now = new Date().toISOString();
  const user = await db
    .insert(users)
    .values({ username, email, password: hashPassword(password), createdAt: now, updatedAt: now })
    .returning()
    .get();

  const token = await signToken({ userId: user.id, email: user.email });
  setCookie(event, "auth_token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
    sameSite: "lax",
  });

  return { id: user.id, username: user.username, email: user.email, avatar: user.avatar };
});
