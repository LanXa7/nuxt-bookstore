import { seed } from "../db/seed";

export default defineNitroPlugin(async () => {
  await seed();
});
