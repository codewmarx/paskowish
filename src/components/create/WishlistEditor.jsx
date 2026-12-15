import { Link2, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { WISH_LIMITS } from "@/lib/wishValidation";
import FieldCounter from "@/components/create/FieldCounter";
import { errorClass, inputClass } from "@/components/create/formStyles";

export default function WishlistEditor({ items, onChange, errors = {} }) {
  function updateItem(id, patch) {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function removeItem(id) {
    onChange(items.filter((item) => item.id !== id));
  }

  function addItem() {
    if (items.length >= WISH_LIMITS.items) return;
    onChange([
      ...items,
      { id: crypto.randomUUID(), name: "", link: "", price: "" },
    ]);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium">
          Wishlist{" "}
          <span className="font-normal text-[#A6AA94]">(optional)</span>
        </p>
        {items.length === 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addItem}
            className="-my-1 h-8 shrink-0 border-transparent bg-[#272B1C] px-3 text-xs text-[#E9EBDB] hover:bg-[#2E3322] hover:text-[#E9EBDB]"
          >
            <Plus className="size-3.5" />
            Add item
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="-my-1 text-[#E9EBDB]/70 hover:bg-white/10 hover:text-[#E9EBDB]"
            onClick={() => removeItem(items[0].id)}
            aria-label="Remove gift idea"
          >
            <Trash2 />
          </Button>
        )}
      </div>

      {items.map((item) => {
        const itemError = errors[item.id] ?? {};

        return (
          <div key={item.id} className="space-y-2">
            <Input
              className={inputClass}
              id={`item-name-${item.id}`}
              value={item.name}
              onChange={(event) =>
                updateItem(item.id, { name: event.target.value })
              }
              placeholder="Name"
              aria-label="Gift idea name"
              aria-invalid={Boolean(itemError.name)}
              maxLength={WISH_LIMITS.itemName}
            />
            {itemError.name && (
              <FieldError className={errorClass}>{itemError.name}</FieldError>
            )}

            <div className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:items-start">
              <div className="space-y-2">
                <InputGroup className="h-10 rounded-lg border-transparent bg-[#272B1C] shadow-none has-[[data-slot=input-group-control]:focus-visible]:border-[#E9EBDB]/30 has-[[data-slot=input-group-control]:focus-visible]:ring-[#E9EBDB]/15">
                  <InputGroupAddon className="text-[#A6AA94]">
                    <Link2 aria-hidden="true" />
                  </InputGroupAddon>
                  <InputGroupInput
                    className="text-[#E9EBDB] placeholder:text-xs placeholder:text-[#A6AA94]/70"
                    value={item.link}
                    onChange={(event) =>
                      updateItem(item.id, { link: event.target.value })
                    }
                    placeholder="Paste link"
                    aria-label="Gift idea link"
                    aria-invalid={Boolean(itemError.link)}
                    inputMode="url"
                    maxLength={WISH_LIMITS.itemLink}
                  />
                </InputGroup>
                {itemError.link && (
                  <FieldError className={errorClass}>
                    {itemError.link}
                  </FieldError>
                )}
              </div>

              <div className="space-y-2">
                <div className="relative">
                  <Input
                    className={`${inputClass} pr-16`}
                    value={item.price}
                    onChange={(event) =>
                      updateItem(item.id, {
                        price: event.target.value.replace(/\D/g, ""),
                      })
                    }
                    placeholder="e.g. 500"
                    aria-label="Gift idea price note"
                    aria-invalid={Boolean(itemError.price)}
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={WISH_LIMITS.itemPrice}
                  />
                  <FieldCounter
                    value={item.price.length}
                    max={WISH_LIMITS.itemPrice}
                  />
                </div>
                {itemError.price && (
                  <FieldError className={errorClass}>
                    {itemError.price}
                  </FieldError>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
