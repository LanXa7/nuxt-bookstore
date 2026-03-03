interface User {
  id: number;
  username: string;
  email: string;
  avatar: string | null;
}

export function useAuth() {
  const user = useState<User | null>("auth_user", () => null);
  const loading = useState("auth_loading", () => false);

  async function fetchUser() {
    try {
      user.value = await $fetch("/api/auth/me");
    } catch {
      user.value = null;
    }
  }

  async function login(email: string, password: string) {
    user.value = await $fetch("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
    await navigateTo("/books");
  }

  async function register(username: string, email: string, password: string) {
    user.value = await $fetch("/api/auth/register", {
      method: "POST",
      body: { username, email, password },
    });
    await navigateTo("/books");
  }

  async function logout() {
    await $fetch("/api/auth/logout", { method: "POST" });
    user.value = null;
    await navigateTo("/login");
  }

  return { user, loading, fetchUser, login, register, logout };
}
