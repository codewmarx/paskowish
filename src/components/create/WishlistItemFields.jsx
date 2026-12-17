import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Link2 } from "lucide-react";
import { WISH_LIMITS } from "@/lib/wishValidation";
import LimitedField from "@/components/create/LimitedField";
import {
  inputClass,
  inputGroupClass,
  microLabelClass,
} from "@/components/create/formStyles";

const compactPeso = new Intl.NumberFormat("en-PH", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function WishlistItemFields({ item, errors, onUpdate }) {
  return (
    <div className="space-y-2">
      <LimitedField
        id={`item-name-${item.id}`}
        label="Gift idea"
        required
        useFieldLabel={false}
        labelClassName={microLabelClass}
        counter={{ value: item.name.length, max: WISH_LIMITS.itemName }}
        counterId={`item-name-count-${item.id}`}
        error={errors.name}
        errorId={`item-name-error-${item.id}`}
      >
        {({ describedby, invalid }) => (
          <Input
            className={`${inputClass} pr-14`}
            id={`item-name-${item.id}`}
            value={item.name}
            onChange={(event) => onUpdate({ name: event.target.value })}
            placeholder="Name"
            aria-required="true"
            aria-invalid={invalid}
            aria-describedby={describedby}
            maxLength={WISH_LIMITS.itemName}
          />
        )}
      </LimitedField>

      <div className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:items-start">
        <LimitedField
          id={`item-link-${item.id}`}
          label="Link (optional)"
          useFieldLabel={false}
          labelClassName={microLabelClass}
          error={errors.link}
          errorId={`item-link-error-${item.id}`}
        >
          {({ describedby, invalid }) => (
            <InputGroup className={inputGroupClass}>
              <InputGroupAddon className="text-[#A6AA94]">
                <Link2 aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                id={`item-link-${item.id}`}
                className="text-[#E9EBDB] placeholder:text-xs placeholder:text-[#A6AA94]"
                value={item.link}
                onChange={(event) => onUpdate({ link: event.target.value })}
                placeholder="Paste link"
                aria-invalid={invalid}
                aria-describedby={describedby}
                inputMode="url"
                maxLength={WISH_LIMITS.itemLink}
              />
            </InputGroup>
          )}
        </LimitedField>

        <LimitedField
          id={`item-price-${item.id}`}
          label="Price (digits, optional)"
          useFieldLabel={false}
          labelClassName={microLabelClass}
          counter={{
            value: `₱${compactPeso.format(Number(item.price || 0))}`,
            max: "₱1B",
            srText: `₱${Number(item.price || 0).toLocaleString("en-PH")} of ₱1 billion`,
          }}
          counterId={`item-price-count-${item.id}`}
          error={errors.price}
          errorId={`item-price-error-${item.id}`}
        >
          {({ describedby, invalid }) => (
            <Input
              id={`item-price-${item.id}`}
              className={`${inputClass} pr-[4.5rem]`}
              value={item.price}
              onChange={(event) =>
                onUpdate({ price: event.target.value.replace(/\D/g, "") })
              }
              placeholder="e.g. 500"
              aria-invalid={invalid}
              aria-describedby={describedby}
              inputMode="numeric"
              autoComplete="off"
              maxLength={WISH_LIMITS.itemPriceDigits}
            />
          )}
        </LimitedField>
      </div>
    </div>
  );
}
