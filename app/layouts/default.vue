<template>
  <div class="flex min-h-screen">
    <AppSidebar />
    <div class="flex flex-1 flex-col">
      <header class="flex h-14 items-center justify-between border-b border-gray-200 px-6 dark:border-gray-800">
        <h1 class="text-lg font-semibold text-gray-900 dark:text-white">图书管理系统</h1>
        <UDropdownMenu :items="userMenuItems">
          <UButton variant="ghost" class="gap-2">
            <UAvatar :src="user?.avatar || undefined" :alt="user?.username" size="sm" />
            <span class="text-sm">{{ user?.username }}</span>
          </UButton>
        </UDropdownMenu>
      </header>
      <main class="flex-1 overflow-auto p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user, logout } = useAuth();

const userMenuItems = computed(() => [
  [
    {
      label: "个人主页",
      icon: "i-lucide-user",
      onSelect: () => navigateTo("/profile"),
    },
  ],
  [
    {
      label: "退出登录",
      icon: "i-lucide-log-out",
      onSelect: () => logout(),
    },
  ],
]);
</script>
