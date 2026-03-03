<template>
  <div>
    <div class="mb-6 flex items-center justify-between">
      <h2 class="text-xl font-semibold">图书管理</h2>
      <div class="flex gap-3">
        <UInput v-model="search" placeholder="搜索书名/作者/ISBN" icon="i-lucide-search" class="w-64" @keyup.enter="loadBooks" />
        <UButton icon="i-lucide-plus" @click="openCreate">新增图书</UButton>
      </div>
    </div>

    <UTable :data="books" :columns="columns" :loading="loading" class="w-full">
      <template #price-cell="{ row }">
        ¥{{ row.original.price.toFixed(2) }}
      </template>
      <template #publishDate-cell="{ row }">
        {{ formatDate(row.original.publishDate) }}
      </template>
      <template #actions-cell="{ row }">
        <div class="flex gap-1">
          <UButton variant="ghost" size="xs" icon="i-lucide-pencil" @click="openEdit(row.original)" />
          <UButton variant="ghost" size="xs" icon="i-lucide-trash-2" color="error" @click="confirmDelete(row.original)" />
        </div>
      </template>
    </UTable>

    <div class="mt-4 flex items-center justify-between">
      <span class="text-sm text-gray-500">共 {{ total }} 条</span>
      <UPagination v-model:page="page" :items-per-page="pageSize" :total="total" @update:page="loadBooks" />
    </div>

    <!-- Create/Edit Modal -->
    <UModal v-model:open="showModal" :title="editingBook ? '编辑图书' : '新增图书'" :ui="{ footer: 'justify-end' }">
      <template #body>
        <UForm :state="bookForm" class="space-y-4" :id="formId" @submit="onSubmit">
          <UFormField label="书名" name="title">
            <UInput v-model="bookForm.title" class="w-full" />
          </UFormField>
          <UFormField label="作者" name="author">
            <UInput v-model="bookForm.author" class="w-full" />
          </UFormField>
          <UFormField label="ISBN" name="isbn">
            <UInput v-model="bookForm.isbn" class="w-full" />
          </UFormField>
          <UFormField label="描述" name="description">
            <UTextarea v-model="bookForm.description" class="w-full" />
          </UFormField>
          <div class="grid grid-cols-3 gap-4">
            <UFormField label="价格" name="price">
              <UInput v-model.number="bookForm.price" type="number" class="w-full" />
            </UFormField>
            <UFormField label="库存" name="stock">
              <UInput v-model.number="bookForm.stock" type="number" class="w-full" />
            </UFormField>
            <UFormField label="出版日期" name="publishDate">
              <UInput v-model="bookForm.publishDate" type="date" class="w-full" />
            </UFormField>
          </div>
        </UForm>
      </template>
      <template #footer="{ close }">
        <UButton variant="outline" @click="close">取消</UButton>
        <UButton type="submit" :form="formId" :loading="submitting">保存</UButton>
      </template>
    </UModal>

    <!-- Delete Confirm Modal -->
    <UModal v-model:open="showDeleteModal" title="确认删除" :ui="{ footer: 'justify-end' }">
      <template #body>
        <p>确定要删除《{{ deletingBook?.title }}》吗？此操作不可撤销。</p>
      </template>
      <template #footer="{ close }">
        <UButton variant="outline" @click="close">取消</UButton>
        <UButton color="error" :loading="submitting" @click="onDelete">删除</UButton>
      </template>
    </UModal>
  </div>
</template>

<script setup lang="ts">
import dayjs from "dayjs";

interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  description: string | null;
  coverImage: string | null;
  publishDate: string | null;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

const toast = useToast();
const loading = ref(false);
const submitting = ref(false);
const books = ref<Book[]>([]);
const total = ref(0);
const page = ref(1);
const pageSize = 10;
const search = ref("");
const formId = useId();

const showModal = ref(false);
const showDeleteModal = ref(false);
const editingBook = ref<Book | null>(null);
const deletingBook = ref<Book | null>(null);

const bookForm = reactive({
  title: "",
  author: "",
  isbn: "",
  description: "",
  price: 0,
  stock: 0,
  publishDate: "",
});

const columns = [
  { accessorKey: "title", header: "书名" },
  { accessorKey: "author", header: "作者" },
  { accessorKey: "isbn", header: "ISBN" },
  { accessorKey: "price", header: "价格" },
  { accessorKey: "stock", header: "库存" },
  { accessorKey: "publishDate", header: "出版日期" },
  { accessorKey: "actions", header: "操作" },
];

function formatDate(d: string | null) {
  return d ? dayjs(d).format("YYYY-MM-DD") : "-";
}

async function loadBooks() {
  loading.value = true;
  try {
    const res = await $fetch<{ items: Book[]; total: number }>("/api/books", {
      query: { page: page.value, pageSize, search: search.value },
    });
    books.value = res.items;
    total.value = res.total;
  } finally {
    loading.value = false;
  }
}

function openCreate() {
  editingBook.value = null;
  Object.assign(bookForm, { title: "", author: "", isbn: "", description: "", price: 0, stock: 0, publishDate: "" });
  showModal.value = true;
}

function openEdit(book: Book) {
  editingBook.value = book;
  Object.assign(bookForm, {
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    description: book.description || "",
    price: book.price,
    stock: book.stock,
    publishDate: book.publishDate ? dayjs(book.publishDate).format("YYYY-MM-DD") : "",
  });
  showModal.value = true;
}

function confirmDelete(book: Book) {
  deletingBook.value = book;
  showDeleteModal.value = true;
}

async function onSubmit() {
  submitting.value = true;
  try {
    const body = {
      ...bookForm,
      publishDate: bookForm.publishDate ? new Date(bookForm.publishDate).toISOString() : null,
    };
    if (editingBook.value) {
      await $fetch(`/api/books/${editingBook.value.id}`, { method: "PUT", body });
      toast.add({ title: "更新成功", color: "success" });
    } else {
      await $fetch("/api/books", { method: "POST", body });
      toast.add({ title: "创建成功", color: "success" });
    }
    showModal.value = false;
    await loadBooks();
  } catch (e: any) {
    toast.add({ title: e.data?.message || "操作失败", color: "error" });
  } finally {
    submitting.value = false;
  }
}

async function onDelete() {
  if (!deletingBook.value) return;
  submitting.value = true;
  try {
    await $fetch(`/api/books/${deletingBook.value.id}`, { method: "DELETE" });
    toast.add({ title: "删除成功", color: "success" });
    showDeleteModal.value = false;
    await loadBooks();
  } catch (e: any) {
    toast.add({ title: e.data?.message || "删除失败", color: "error" });
  } finally {
    submitting.value = false;
  }
}

onMounted(() => loadBooks());
</script>
