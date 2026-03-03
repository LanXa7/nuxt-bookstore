export default defineNuxtRouteMiddleware(async (to) => {
  const { user, fetchUser } = useAuth();

  if (!user.value) {
    await fetchUser();
  }

  const publicPages = ["/login", "/register", "/reset-password"];
  if (!user.value && !publicPages.includes(to.path)) {
    return navigateTo("/login");
  }
  if (user.value && publicPages.includes(to.path)) {
    return navigateTo("/books");
  }
});
