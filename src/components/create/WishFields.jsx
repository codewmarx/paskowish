import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ThemePicker from "@/components/create/ThemePicker";
import FieldCounter from "@/components/create/FieldCounter";
import SongPicker from "@/components/create/SongPicker";
import WishlistEditor from "@/components/create/WishlistEditor";
import {
  errorClass,
  inputClass,
  labelClass,
  mutedClass,
  textareaClass,
} from "@/components/create/formStyles";
import { WISH_LIMITS as MAX } from "@/lib/wishValidation";

export default function WishFields({ form }) {
  const {
    mode,
    recipient,
    sender,
    codename,
    message,
    hint,
    items,
    song,
    themeKey,
    errors,
    setRecipient,
    setSender,
    setMessage,
    setHint,
    setSong,
    setThemeKey,
    clearError,
    handleItemsChange,
    regenerateCodename,
  } = form;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field className="gap-2">
          <FieldLabel htmlFor="recipient" className={labelClass}>
            To
          </FieldLabel>
          <div className="relative">
            <Input
              className={`${inputClass} pr-14`}
              id="recipient"
              value={recipient}
              onChange={(event) => {
                setRecipient(event.target.value);
                clearError("recipient");
              }}
              placeholder="e.g. Lola"
              maxLength={MAX.recipient}
              autoComplete="off"
              aria-invalid={Boolean(errors.recipient)}
            />
            <FieldCounter value={recipient.length} max={MAX.recipient} />
          </div>
          {errors.recipient && (
            <FieldError className={errorClass}>{errors.recipient}</FieldError>
          )}
        </Field>

        {mode === "open" ? (
          <Field className="gap-2">
            <FieldLabel htmlFor="sender" className={labelClass}>
              From
            </FieldLabel>
            <div className="relative">
              <Input
                className={`${inputClass} pr-14`}
                id="sender"
                value={sender}
                onChange={(event) => {
                  setSender(event.target.value);
                  clearError("sender");
                }}
                placeholder="Your name"
                maxLength={MAX.sender}
                autoComplete="name"
                aria-invalid={Boolean(errors.sender)}
              />
              <FieldCounter value={sender.length} max={MAX.sender} />
            </div>
            {errors.sender && (
              <FieldError className={errorClass}>{errors.sender}</FieldError>
            )}
          </Field>
        ) : (
          <Field className="gap-2">
            <p className="text-[11px] leading-5 text-[#A6AA94]">
              Real name stays hidden
            </p>
            <div className="flex h-10 items-center justify-between gap-2 rounded-lg bg-[#272B1C] px-3">
              <p className="truncate text-[13px] font-medium" title={codename}>
                {codename}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label="Generate a new codename"
                title="Generate a new codename"
                className="h-9 shrink-0 px-2 text-xs text-[#E9EBDB]/80 hover:bg-white/10 hover:text-[#E9EBDB]"
                onClick={regenerateCodename}
              >
                <Shuffle className="size-3.5" />
                <span className="sm:hidden">New name</span>
              </Button>
            </div>
          </Field>
        )}
      </div>

      <Field className="gap-2">
        <FieldLabel htmlFor="message" className={labelClass}>
          Message
        </FieldLabel>
        <div className="relative">
          <Textarea
            id="message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              clearError("message");
            }}
            placeholder="Write a short wish"
            maxLength={MAX.message}
            aria-invalid={Boolean(errors.message)}
            className={`${textareaClass} pr-16`}
          />
          <FieldCounter value={message.length} max={MAX.message} align="top" />
        </div>
        {errors.message && (
          <FieldError className={errorClass}>{errors.message}</FieldError>
        )}
      </Field>

      <Field className="gap-2">
        <FieldLabel htmlFor="hint" className={labelClass}>
          Hint
        </FieldLabel>
        <div className="relative">
          <Input
            id="hint"
            value={hint}
            onChange={(event) => {
              setHint(event.target.value);
              clearError("hint");
            }}
            placeholder="e.g. a shared memory"
            maxLength={MAX.hint}
            aria-invalid={Boolean(errors.hint)}
            className={`${inputClass} pr-14`}
          />
          <FieldCounter value={hint.length} max={MAX.hint} />
        </div>
        {errors.hint ? (
          <FieldError className={errorClass}>{errors.hint}</FieldError>
        ) : (
          <FieldDescription className={`text-xs leading-snug ${mutedClass}`}>
            Shown before the gift opens.
          </FieldDescription>
        )}
      </Field>

      <WishlistEditor
        items={items}
        onChange={handleItemsChange}
        errors={errors.items ?? {}}
      />

      <SongPicker value={song} onChange={setSong} />

      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium">Card theme</p>
        <ThemePicker value={themeKey} onChange={setThemeKey} />
      </div>
    </>
  );
}
