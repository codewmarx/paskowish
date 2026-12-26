import { FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import CodenamePanel from "@/components/create/CodenamePanel";
import ResetIcon from "@/components/icons/ResetIcon";
import SongPicker from "@/components/create/SongPicker";
import WishlistEditor from "@/components/create/WishlistEditor";
import LimitedField from "@/components/create/LimitedField";
import {
  inputClass,
  mutedClass,
  textareaClass,
} from "@/components/create/formStyles";
import { WISH_LIMITS as MAX } from "@/lib/wishValidation";

export default function WishFields({ form, onResetRequest }) {
  const {
    mode,
    recipient,
    sender,
    codename,
    message,
    items,
    song,
    errors,
    setRecipient,
    setSender,
    setMessage,
    setSong,
    clearError,
    handleItemsChange,
    regenerateCodename,
  } = form;

  const hasDraft =
    [recipient, sender, message].some((value) => value.trim().length > 0) ||
    items.length > 0 ||
    Boolean(song);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {mode === "open" ? (
          <LimitedField
            id="sender"
            label="From"
            counter={{ value: sender.length, max: MAX.sender }}
            error={errors.sender}
          >
            {({ describedby, invalid }) => (
              <Input
                className={`${inputClass} pr-14`}
                id="sender"
                value={sender}
                onChange={(event) => {
                  setSender(event.target.value);
                  clearError("sender");
                }}
                placeholder="your name"
                maxLength={MAX.sender}
                autoComplete="name"
                aria-required="true"
                aria-invalid={invalid}
                aria-describedby={describedby}
              />
            )}
          </LimitedField>
        ) : (
          <CodenamePanel
            codename={codename}
            onRegenerate={regenerateCodename}
          />
        )}

        <LimitedField
          id="recipient"
          label="To"
          counter={{ value: recipient.length, max: MAX.recipient }}
          error={errors.recipient}
        >
          {({ describedby, invalid }) => (
            <Input
              className={`${inputClass} pr-14`}
              id="recipient"
              value={recipient}
              onChange={(event) => {
                setRecipient(event.target.value);
                clearError("recipient");
              }}
              placeholder="e.g. someone special"
              maxLength={MAX.recipient}
              autoComplete="off"
              aria-required="true"
              aria-invalid={invalid}
              aria-describedby={describedby}
            />
          )}
        </LimitedField>
      </div>

      <div className="flex flex-col gap-1.5">
        <LimitedField
          id="message"
          label="Message"
          counter={{ value: message.length, max: MAX.message, align: "top" }}
          error={errors.message}
          help={
            <FieldDescription
              className={`hidden text-xs leading-snug sm:block ${mutedClass}`}
            >
              Press Ctrl+Enter to create.
            </FieldDescription>
          }
        >
          {({ describedby, invalid }) => (
            <Textarea
              id="message"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                clearError("message");
              }}
              placeholder="Write a short wish"
              maxLength={MAX.message}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
              aria-required="true"
              aria-invalid={invalid}
              aria-describedby={describedby}
              className={`${textareaClass} pr-16`}
            />
          )}
        </LimitedField>

        {hasDraft && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onResetRequest}
              aria-label="Reset all fields, wishlist, and song"
              aria-haspopup="dialog"
              title="Reset all fields, wishlist, and song"
              className="relative inline-flex items-center gap-1 rounded text-[11px] leading-none font-medium text-[#A6AA94] transition-colors after:absolute after:-inset-x-2 after:-inset-y-4 after:content-[''] hover:text-[#E9EBDB] focus-visible:ring-2 focus-visible:ring-[#E9EBDB]/60 focus-visible:outline-none"
            >
              <ResetIcon className="size-3" aria-hidden="true" />
              Reset
            </button>
          </div>
        )}
      </div>

      <section
        aria-labelledby="optional-extras-heading"
        className="flex flex-col gap-4 pt-4 sm:pt-1"
      >
        <h2
          id="optional-extras-heading"
          className="text-xs font-semibold tracking-[0.08em] text-[#A6AA94] uppercase"
        >
          Optional extras
        </h2>

        <SongPicker value={song} onChange={setSong} />

        <WishlistEditor
          items={items}
          onChange={handleItemsChange}
          errors={errors.items ?? {}}
        />
      </section>
    </div>
  );
}
