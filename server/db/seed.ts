import { db } from "./index";
import { users, books } from "./schema";
import { hashPassword } from "../utils/password";
import { count } from "drizzle-orm";

export async function seed() {
  const result = await db.select({total: count()}).from(users);
  if (result.length > 0) {
    const total = result[0]?.total;
    if (total && total > 0) return;
  } else {
    throw new Error("No results found");
  }

  const now = new Date().toISOString();
  const pwd = hashPassword("123456");

  await db.insert(users).values([
    { username: "Admin", email: "admin@test.com", password: pwd, createdAt: now, updatedAt: now },
    { username: "Alice", email: "alice@test.com", password: pwd, createdAt: now, updatedAt: now },
    { username: "Bob", email: "bob@test.com", password: pwd, createdAt: now, updatedAt: now },
    { username: "Charlie", email: "charlie@test.com", password: pwd, createdAt: now, updatedAt: now },
    { username: "Diana", email: "diana@test.com", password: pwd, createdAt: now, updatedAt: now },
  ]);

  const bookData = [
    { title: "JavaScript 高级程序设计", author: "Matt Frisbie", isbn: "978-7-115-54537-8", description: "JavaScript 经典红宝书第四版", price: 129.0, stock: 50 },
    { title: "深入浅出 Vue.js", author: "刘博文", isbn: "978-7-115-51536-4", description: "Vue.js 框架设计与实现原理", price: 79.0, stock: 35 },
    { title: "TypeScript 编程", author: "Boris Cherny", isbn: "978-7-115-54206-3", description: "TypeScript 全面指南", price: 89.9, stock: 40 },
    { title: "Node.js 设计模式", author: "Mario Casciaro", isbn: "978-7-115-53847-9", description: "Node.js 设计模式与最佳实践", price: 108.0, stock: 25 },
    { title: "CSS 权威指南", author: "Eric Meyer", isbn: "978-7-115-51542-5", description: "CSS 全面参考手册", price: 139.0, stock: 30 },
    { title: "算法导论", author: "Thomas Cormen", isbn: "978-7-111-40701-0", description: "计算机算法经典教材", price: 128.0, stock: 20 },
    { title: "代码整洁之道", author: "Robert C. Martin", isbn: "978-7-115-21687-8", description: "编写可读、可维护代码的实践指南", price: 59.0, stock: 45 },
    { title: "设计模式", author: "Erich Gamma", isbn: "978-7-111-07575-2", description: "可复用面向对象软件的基础", price: 69.9, stock: 30 },
    { title: "重构", author: "Martin Fowler", isbn: "978-7-115-50846-5", description: "改善既有代码的设计", price: 99.0, stock: 35 },
    { title: "计算机网络", author: "James Kurose", isbn: "978-7-111-59971-4", description: "自顶向下方法", price: 89.0, stock: 25 },
    { title: "数据库系统概念", author: "Abraham Silberschatz", isbn: "978-7-111-63687-7", description: "数据库领域经典教材", price: 99.0, stock: 20 },
    { title: "操作系统概念", author: "Abraham Silberschatz", isbn: "978-7-111-60436-4", description: "操作系统经典教材", price: 89.0, stock: 22 },
    { title: "编译原理", author: "Alfred Aho", isbn: "978-7-111-25121-7", description: "龙书，编译器设计经典", price: 89.0, stock: 15 },
    { title: "人月神话", author: "able Brooks Jr.", isbn: "978-7-302-15584-1", description: "软件工程经典著作", price: 49.0, stock: 50 },
    { title: "程序员修炼之道", author: "able Hunt", isbn: "978-7-121-38564-7", description: "从小工到专家", price: 89.0, stock: 40 },
    { title: "Rust 程序设计", author: "Steve Klabnik", isbn: "978-7-115-57130-9", description: "Rust 官方推荐入门书", price: 109.0, stock: 18 },
    { title: "Go 语言实战", author: "William Kennedy", isbn: "978-7-115-44565-3", description: "Go 语言实战开发指南", price: 59.0, stock: 32 },
    { title: "Python 编程", author: "Eric Matthes", isbn: "978-7-115-54608-5", description: "从入门到实践", price: 89.9, stock: 55 },
    { title: "Linux 命令行大全", author: "William Shotts", isbn: "978-7-115-52658-2", description: "Linux 命令行与 Shell 脚本", price: 99.0, stock: 28 },
    { title: "Docker 实战", author: "Jeff Nickoloff", isbn: "978-7-115-48839-1", description: "容器化应用开发与部署", price: 79.0, stock: 33 },
  ];

  await db.insert(books).values(
    bookData.map((b) => ({
      ...b,
      publishDate: "2023-01-15T00:00:00.000Z",
      createdAt: now,
      updatedAt: now,
    }))
  );
}
