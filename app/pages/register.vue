<template>
  <NuxtLayout name="auth">
    <template #default>
      <h2 class="mb-6 text-center text-xl font-semibold">注册</h2>
      <UForm :state="form" :validate="validate" class="space-y-4" @submit="onSubmit">
        <UFormField label="用户名" name="username">
          <UInput v-model="form.username" placeholder="请输入用户名" class="w-full" />
        </UFormField>
        <UFormField label="邮箱" name="email">
          <UInput v-model="form.email" type="email" placeholder="请输入邮箱" class="w-full" />
        </UFormField>
        <UFormField label="密码" name="password">
          <UInput v-model="form.password" type="password" placeholder="请输入密码" class="w-full" />
        </UFormField>
        <UButton type="submit" block :loading="loading">注册</UButton>
      </UForm>
      <div class="mt-4 text-center text-sm">
        <NuxtLink to="/login" class="text-primary">已有账号？去登录</NuxtLink>
      </div>
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const { register } = useAuth();
const toast = useToast();
const loading = ref(false);

const form = reactive({ username: "", email: "", password: "" });

function validate(state: typeof form) {
  const errors = [];
  if (!state.username) errors.push({ name: "username", message: "请输入用户名" });
  if (!state.email) errors.push({ name: "email", message: "请输入邮箱" });
  if (!state.password) errors.push({ name: "password", message: "请输入密码" });
  return errors;
}

async function onSubmit() {
  loading.value = true;
  try {
    await register(form.username, form.email, form.password);
  } catch (e: any) {
    toast.add({ title: e.data?.message || "注册失败", color: "error" });
  } finally {
    loading.value = false;
  }
}
</script>
