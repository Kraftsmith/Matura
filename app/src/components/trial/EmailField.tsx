import React, { useId } from 'react';
import { TriangleAlert } from 'lucide-react';
import type { I18nKey } from '../../i18n';
import { useSettings } from '../../useSettings';

export const EmailField: React.FC<{ value: string; problem?: I18nKey; onChange: (v: string) => void; inputRef?: React.Ref<HTMLInputElement> }> = ({ value, problem, onChange, inputRef }) => {
  const { t } = useSettings();
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {t('trial.email.label')}
      </label>
      <input
        ref={inputRef}
        id={id}
        type="email"
        autoComplete="email"
        inputMode="email"
        value={value}
        aria-invalid={problem ? true : undefined}
        aria-describedby={problem ? `${id}-problem` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-12 w-full rounded-lg border border-ink-2 bg-surface px-4 py-[11px] focus:outline-2 focus:outline-offset-2 focus:outline-primary aria-invalid:border-2 aria-invalid:border-warning"
      />
      {problem && (
        <p id={`${id}-problem`} role="alert" className="mt-2 flex gap-2 text-warning">
          <TriangleAlert aria-hidden className="h-6 w-6 shrink-0" />
          {t(problem)}
        </p>
      )}
    </div>
  );
};
