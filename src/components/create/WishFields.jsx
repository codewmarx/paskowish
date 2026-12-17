import { FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ThemePicker from "@/components/create/ThemePicker";
import CodenamePanel from "@/components/create/CodenamePanel";
import FieldRowHeader from "@/components/create/FieldRowHeader";
import SongPicker from "@/components/create/SongPicker";
import WishlistEditor from "@/components/create/WishlistEditor";
import LimitedField from "@/components/create/LimitedField";
import {
  inputClass,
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
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <LimitedField
          id="recipient"
          label="To"
          required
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
              placeholder="e.g. Lola"
              maxLength={MAX.recipient}
              autoComplete="off"
              aria-required="true"
              aria-invalid={invalid}
              aria-describedby={describedby}
            />
          )}
        </LimitedField>

        {mode === "open" ? (
          <LimitedField
            id="sender"
            label="From"
            required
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
                placeholder="Your name"
                maxLength={MAX.sender}
                autoComplete="name"
                aria-required="true"
                aria-invalid={invalid}
                aria-describedby={describedby}
              />
            )}
          </LimitedField>
        ) : (
          <CodenamePanel codename={codename} onRegenerate={regenerateCodename} />
        )}
      </div>

      <LimitedField
        id="message"
        label="Message"
        required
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

      <LimitedField
        id="hint"
        label="Hint"
        optional
        counter={{ value: hint.length, max: MAX.hint }}
        error={errors.hint}
        helpId="hint-help"
        help={
          <FieldDescription
            id="hint-help"
            className={`text-xs leading-snug ${mutedClass}`}
          >
            Shown before the gift opens.
          </FieldDescription>
        }
      >
        {({ describedby, invalid }) => (
          <Input
            id="hint"
            value={hint}
            onChange={(event) => {
              setHint(event.target.value);
              clearError("hint");
            }}
            placeholder="e.g. a shared memory"
            maxLength={MAX.hint}
            aria-invalid={invalid}
            aria-describedby={describedby}
            className={`${inputClass} pr-14`}
          />
        )}
      </LimitedField>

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

        <WishlistEditor
          items={items}
          onChange={handleItemsChange}
          errors={errors.items ?? {}}
        />

        <SongPicker value={song} onChange={setSong} />

        <div className="lg:hidden">
          <FieldRowHeader label="Card theme">
            <ThemePicker value={themeKey} onChange={setThemeKey} />
          </FieldRowHeader>
        </div>
      </section>
    </div>
  );
}
