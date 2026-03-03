<template>
  <NuxtLayout name="auth">
    <template #default>
      <h2 class="mb-6 text-center text-xl font-semibold">重置密码</h2>
      <UForm :state="form" :validate="validate" class="space-y-4" @submit="onSubmit">
        <UFormField label="邮箱" name="email">
          <UInput v-model="form.email" type="email" placeholder="请输入注册邮箱" class="w-full" />
        </UFormField>
        <UFormField label="新密码" name="newPassword">
          <UInput v-model="form.newPassword" type="password" placeholder="请输入新密码" class="w-full" />
        </UFormField>
        <UButton type="submit" block :loading="loading">重置密码</UButton>
      </UForm>
      <div class="mt-4 text-center text-sm">
        <NuxtLink to="/login" class="text-primary">返回登录</NuxtLink>
      </div>
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false });

const toast = useToast();
const loading = ref(false);

const form = reactive({ email: "", newPassword: "" });

function validate(state: typeof form) {
  const errors = [];
  if (!state.email) errors.push({ name: "email", message: "请输入邮箱" });
  if (!state.newPassword) errors.push({ name: "newPassword", message: "请输入新密码" });
  return errors;
}

async function onSubmit() {
  loading.value = true;
  try {
    await $fetch("/api/auth/reset-password", {
      method: "POST",
      body: { email: form.email, newPassword: form.newPassword },
    });
    toast.add({ title: "密码重置成功，请登录", color: "success" });
    navigateTo("/login");
  } catch (e: any) {
    toast.add({ title: e.data?.message || "重置失败", color: "error" });
  } finally {
    loading.value = false;
  }
}
</script>
