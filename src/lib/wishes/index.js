// Public API for wish persistence. App code imports from "@/lib/wishes".
export {
  createWish,
  filterWishesByRecipient,
  getWishBySlug,
  listWishes,
  WishServiceError,
} from "./service";
