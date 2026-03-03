<template>
  <div class="mx-auto max-w-2xl space-y-8">
    <h2 class="text-xl font-semibold">个人主页</h2>

    <!-- Avatar & Username -->
    <UCard>
      <template #header>
        <h3 class="font-medium">基本信息</h3>
      </template>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <UAvatar :src="user?.avatar || undefined" :alt="user?.username" size="xl" />
          <div>
            <UButton variant="outline" size="sm" @click="triggerUpload">更换头像</UButton>
            <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="onFileChange" />
          </div>
        </div>
        <UFormField label="用户名">
          <UInput v-model="profileForm.username" class="w-full" />
        </UFormField>
        <UFormField label="邮箱">
          <UInput :model-value="user?.email" disabled class="w-full" />
        </UFormField>
        <UButton :loading="savingProfile" @click="saveProfile">保存</UButton>
      </div>
    </UCard>

    <!-- Change Password -->
    <UCard>
      <template #header>
        <h3 class="font-medium">修改密码</h3>
      </template>
      <UForm :state="pwdForm" class="space-y-4" @submit="changePassword">
        <UFormField label="旧密码" name="oldPassword">
          <UInput v-model="pwdForm.oldPassword" type="password" class="w-full" />
        </UFormField>
        <UFormField label="新密码" name="newPassword">
          <UInput v-model="pwdForm.newPassword" type="password" class="w-full" />
        </UFormField>
        <UButton type="submit" :loading="savingPwd">修改密码</UButton>
      </UForm>
    </UCard>
  </div>
</template>

<script setup lang="ts">
const { user, fetchUser } = useAuth();
const toast = useToast();

const fileInput = ref<HTMLInputElement>();
const savingProfile = ref(false);
const savingPwd = ref(false);

const profileForm = reactive({
  username: user.value?.username || "",
  avatar: user.value?.avatar || "",
});

const pwdForm = reactive({ oldPassword: "", newPassword: "" });

watch(user, (u) => {
  if (u) {
    profileForm.username = u.username;
    profileForm.avatar = u.avatar || "";
  }
});

function triggerUpload() {
  fileInput.value?.click();
}

function onFileChange(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    profileForm.avatar = reader.result as string;
  };
  reader.readAsDataURL(file);
}

async function saveProfile() {
  savingProfile.value = true;
  try {
    await $fetch("/api/profile", {
      method: "PUT",
      body: { username: profileForm.username, avatar: profileForm.avatar || null },
    });
    await fetchUser();
    toast.add({ title: "保存成功", color: "success" });
  } catch (e: any) {
    toast.add({ title: e.data?.message || "保存失败", color: "error" });
  } finally {
    savingProfile.value = false;
  }
}

async function changePassword() {
  if (!pwdForm.oldPassword || !pwdForm.newPassword) {
    toast.add({ title: "请填写完整", color: "error" });
    return;
  }
  savingPwd.value = true;
  try {
    await $fetch("/api/profile/password", {
      method: "PUT",
      body: pwdForm,
    });
    toast.add({ title: "密码修改成功", color: "success" });
    pwdForm.oldPassword = "";
    pwdForm.newPassword = "";
  } catch (e: any) {
    toast.add({ title: e.data?.message || "修改失败", color: "error" });
  } finally {
    savingPwd.value = false;
  }
}
</script>
