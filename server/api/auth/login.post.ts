import { db } from "../../db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { signToken } from "../../utils/jwt";
import { verifyPassword } from "../../utils/password";

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event);

  if (!email || !password) {
    throw createError({ statusCode: 400, message: "邮箱和密码不能为空" });
  }

  const user = await db.select().from(users).where(eq(users.email, email)).get();
  if (!user || !verifyPassword(password, user.password)) {
    throw createError({ statusCode: 401, message: "邮箱或密码错误" });
  }

  const token = await signToken({ userId: user.id, email: user.email });
  setCookie(event, "auth_token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
    sameSite: "lax",
  });

  return { id: user.id, username: user.username, email: user.email, avatar: user.avatar };
});
