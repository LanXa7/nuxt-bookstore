<template>
  <nav class="flex w-56 flex-col border-r border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
    <div class="flex h-14 items-center px-4 font-semibold text-gray-900 dark:text-white">
      <UIcon name="i-lucide-book-open" class="mr-2 size-5" />
      BookStore
    </div>
    <div class="flex-1 space-y-1 px-3 py-2">
      <UButton
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :icon="item.icon"
        :variant="route.path === item.to ? 'soft' : 'ghost'"
        block
        class="justify-start"
      >
        {{ item.label }}
      </UButton>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute();

const navItems = [
  { label: "图书管理", to: "/books", icon: "i-lucide-library" },
  { label: "个人主页", to: "/profile", icon: "i-lucide-user" },
];
</script>
