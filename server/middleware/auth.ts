import { verifyToken } from "../utils/jwt";

export default defineEventHandler(async (event) => {
  const token = getCookie(event, "auth_token");
  if (token) {
    const payload = await verifyToken(token);
    if (payload) {
      event.context.user = payload;
    }
  }
});
