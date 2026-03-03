<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
    <div class="w-full max-w-md p-6">
      <div class="mb-8 text-center">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">图书管理系统</h1>
      </div>
      <UCard>
        <slot />
      </UCard>
    </div>
  </div>
</template>
