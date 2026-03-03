<template>
  <NuxtLayout name="auth">
    <template #default>
      <h2 class="mb-6 text-center text-xl font-semibold">登录</h2>
      <UForm :state="form" :validate="validate" class="space-y-4" @submit="onSubmit">
        <UFormField label="邮箱" name="email">
          <UInput v-model="form.email" type="email" placeholder="请输入邮箱" class="w-full" />
        </UFormField>
        <UFormField label="密码" name="password">
          <UInput v-model="form.password" type="password" placeholder="请输入密码" class="w-full" />
        </UFormField>
        <UButton type="submit" block :loading="loading">登录</UButton>
      </UForm>
      <div class="mt-4 flex justify-between text-sm">
        <NuxtLink to="/register" class="text-primary">注册账号</NuxtLink>
        <NuxtLink to="/reset-password" class="text-primary">忘记密码</NuxtLink>
      </div>
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const { login } = useAuth();
const toast = useToast();
const loading = ref(false);

const form = reactive({ email: "", password: "" });

function validate(state: typeof form) {
  const errors = [];
  if (!state.email) errors.push({ name: "email", message: "请输入邮箱" });
  if (!state.password) errors.push({ name: "password", message: "请输入密码" });
  return errors;
}

async function onSubmit() {
  loading.value = true;
  try {
    await login(form.email, form.password);
  } catch (e: any) {
    toast.add({ title: e.data?.message || "登录失败", color: "error" });
  } finally {
    loading.value = false;
  }
}
</script>
