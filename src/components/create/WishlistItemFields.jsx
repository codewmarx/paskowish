import { Input } from "@/components/ui/input";
import { WISH_LIMITS } from "@/lib/wishValidation";
import { formatPeso } from "@/lib/format";
import LimitedField from "@/components/create/LimitedField";
import {
  inputClass,
  microLabelClass,
} from "@/components/create/formStyles";

export default function WishlistItemFields({ item, errors, onUpdate }) {
  const priceAmount = Number(item.price || 0);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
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

      <LimitedField
        id={`item-price-${item.id}`}
        label="Price (digits, optional)"
        useFieldLabel={false}
        labelClassName={microLabelClass}
        counter={{
          value: formatPeso(item.price),
          srText: `₱${priceAmount.toLocaleString("en-PH")}`,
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
  );
}
