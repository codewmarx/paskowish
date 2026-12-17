import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import FieldCounter from "@/components/create/FieldCounter";
import { errorClass, labelClass } from "@/components/create/formStyles";

export default function LimitedField({
  id,
  label,
  required = false,
  optional = false,
  labelClassName = labelClass,
  useFieldLabel = true,
  counter,
  counterId,
  error,
  errorId,
  help,
  helpId,
  children,
}) {
  const resolvedCounterId = counter ? (counterId ?? `${id}-count`) : null;
  const resolvedErrorId = errorId ?? `${id}-error`;
  const describedby =
    [
      resolvedCounterId,
      error ? resolvedErrorId : (helpId ?? null),
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const labelContent = (
    <>
      {label}
      {required && (
        <>
          {" "}
          <span aria-hidden="true" className="text-[#A6AA94]">
            *
          </span>
        </>
      )}
      {optional && (
        <>
          {" "}
          <span className="font-normal text-[#A6AA94]">(optional)</span>
        </>
      )}
    </>
  );

  return (
    <Field className="gap-2">
      {useFieldLabel ? (
        <FieldLabel htmlFor={id} className={labelClassName}>
          {labelContent}
        </FieldLabel>
      ) : (
        <label htmlFor={id} className={labelClassName}>
          {labelContent}
        </label>
      )}
      <div className="relative">
        {typeof children === "function"
          ? children({ describedby, invalid: Boolean(error) })
          : children}
        {counter && (
          <FieldCounter
            id={resolvedCounterId}
            value={counter.value}
            max={counter.max}
            align={counter.align}
            srText={counter.srText}
          />
        )}
      </div>
      {error ? (
        <FieldError id={resolvedErrorId} className={errorClass}>
          {error}
        </FieldError>
      ) : (
        help
      )}
    </Field>
  );
}
