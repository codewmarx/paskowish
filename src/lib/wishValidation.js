import { isValidSong } from "@/lib/songs";

export const WISH_LIMITS = {
  recipient: 20,
  sender: 20,
  message: 1000,
  hint: 20,
  items: 1,
  itemName: 20,
  itemPriceDigits: 10,
  textMin: 4,
};

export function validateWish({
  mode,
  recipient,
  sender,
  message,
  hint,
  items,
  song,
}) {
  const errors = {};

  if (!recipient.trim()) {
    errors.recipient = "Add who this wish is for.";
  } else if (recipient.trim().length > WISH_LIMITS.recipient) {
    errors.recipient = `Use ${WISH_LIMITS.recipient} characters or less.`;
  }

  if (mode === "open") {
    if (!sender.trim()) {
      errors.sender = "Add your name, or switch to Secret.";
    } else if (sender.trim().length > WISH_LIMITS.sender) {
      errors.sender = `Use ${WISH_LIMITS.sender} characters or less.`;
    }
  }

  const trimmedMessage = message.trim();

  if (!trimmedMessage) {
    errors.message = "Write a short message.";
  } else if (trimmedMessage.length < WISH_LIMITS.textMin) {
    errors.message = `Write at least ${WISH_LIMITS.textMin} characters.`;
  } else if (trimmedMessage.length > WISH_LIMITS.message) {
    errors.message = `Keep the message to ${WISH_LIMITS.message} characters.`;
  }

  if (hint.trim().length > WISH_LIMITS.hint) {
    errors.hint = `Keep the hint to ${WISH_LIMITS.hint} characters.`;
  }

  const itemErrors = {};
  items.forEach((item) => {
    const next = {};

    if (!item.name.trim()) {
      next.name = "Add a name for this item.";
    } else if (item.name.trim().length < WISH_LIMITS.textMin) {
      next.name = `Use at least ${WISH_LIMITS.textMin} characters.`;
    } else if (item.name.trim().length > WISH_LIMITS.itemName) {
      next.name = `Use ${WISH_LIMITS.itemName} characters or less.`;
    }

    if (item.link.trim() && !/^https?:\/\/\S+$/i.test(item.link.trim())) {
      next.link = "Use a full link that starts with https://";
    }

    if (Object.keys(next).length > 0) itemErrors[item.id] = next;
  });

  if (Object.keys(itemErrors).length > 0) {
    errors.items = itemErrors;
  }

  if (song && !isValidSong(song)) {
    errors.song = "Pick the song again from the list.";
  }

  return errors;
}
