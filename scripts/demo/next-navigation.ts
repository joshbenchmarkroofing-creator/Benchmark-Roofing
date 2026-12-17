import { useRoute } from "./router";
export const usePathname = () => useRoute().path;
export class NotFoundError extends Error {}
export function notFound(): never {
  throw new NotFoundError("not found");
}
export const useRouter = () => ({ push: () => {}, replace: () => {} });
