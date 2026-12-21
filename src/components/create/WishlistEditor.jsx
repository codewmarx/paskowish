import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WISH_LIMITS } from "@/lib/wishValidation";
import FieldRowHeader from "@/components/create/FieldRowHeader";
import WishlistItemFields from "@/components/create/WishlistItemFields";
import { rowButtonClass } from "@/components/create/formStyles";

// crypto.randomUUID is only available in secure contexts (HTTPS/localhost),
// so fall back for plain-HTTP LAN testing.
let fallbackIdCounter = 0;
function createItemId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  fallbackIdCounter += 1;
  return `wish-item-${Date.now()}-${fallbackIdCounter}`;
}

export default function WishlistEditor({ items, onChange, errors = {} }) {
  function updateItem(id, patch) {
    onChange(
      items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  function removeItem(id) {
    onChange(items.filter((item) => item.id !== id));
  }

  function addItem() {
    if (items.length >= WISH_LIMITS.items) return;
    onChange([
      ...items,
      { id: createItemId(), name: "", link: "", price: "" },
    ]);
  }

  return (
    <div className="space-y-2">
      <FieldRowHeader label="Wishlist" optional>
        {items.length === 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addItem}
            className={rowButtonClass}
          >
            <Plus className="size-3.5" />
            Add item
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="relative -my-1 text-[#E9EBDB]/70 after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[''] hover:bg-white/10 hover:text-[#E9EBDB]"
            onClick={() => removeItem(items.at(-1).id)}
            aria-label="Remove gift idea"
          >
            <Trash2 />
          </Button>
        )}
      </FieldRowHeader>

      {items.map((item) => (
        <WishlistItemFields
          key={item.id}
          item={item}
          errors={errors[item.id] ?? {}}
          onUpdate={(patch) => updateItem(item.id, patch)}
        />
      ))}
    </div>
  );
}
