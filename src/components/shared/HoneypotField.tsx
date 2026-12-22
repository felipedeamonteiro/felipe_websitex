import type { UseFormRegisterReturn } from 'react-hook-form';

/**
 * Bot trap: people never see or reach this field, but form-filling bots
 * complete it, and /api/contact rejects any message where it has a value.
 */
export default function HoneypotField({
  registration,
}: {
  registration: UseFormRegisterReturn;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute h-px w-px overflow-hidden [clip-path:inset(50%)]"
    >
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" {...registration} />
      </label>
    </div>
  );
}
