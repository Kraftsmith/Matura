import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';
import { Button } from '../ui';
import { useSettings } from '../../useSettings';

/**
 * "Nagraj się" (Spec - Egzamin i luki §7.2, step 3): records on the device with MediaRecorder and plays it back.
 * Nothing is sent anywhere; the recording is dropped when the component goes away.
 */
export const Recorder: React.FC<{ label?: string }> = ({ label }) => {
  const { t } = useSettings();
  const [state, setState] = useState<'idle' | 'recording' | 'denied'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const urlRef = useRef<string | null>(null);

  const supported = typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia;

  useEffect(
    () => () => {
      recorder.current?.stream.getTracks().forEach((tr) => tr.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        const next = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
        urlRef.current = next;
        setUrl(next);
        setState('idle');
      };
      recorder.current = rec;
      rec.start();
      setState('recording');
    } catch {
      setState('denied');
    }
  };

  const stop = () => recorder.current?.state === 'recording' && recorder.current.stop();

  if (!supported) return null;

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center gap-3">
        {state === 'recording' ? (
          <Button size="sm" variant="secondary" onClick={stop}>
            <Square className="h-4 w-4" />
            {t('speak.stop')}
          </Button>
        ) : (
          <Button size={label ? 'md' : 'sm'} variant={label ? 'primary' : 'secondary'} onClick={start}>
            <Mic className="h-4 w-4" />
            {label ?? t('speak.record')}
          </Button>
        )}
        {state === 'recording' && (
          <span className="inline-flex items-center gap-1.5 text-sm text-error" aria-live="polite">
            <span className="h-2 w-2 animate-pulse rounded-full bg-error" aria-hidden />
            {t('speak.recording')}
          </span>
        )}
        {url && state !== 'recording' && <audio controls src={url} className="h-9" aria-label={t('speak.play')} />}
      </div>
      <p className="text-sm leading-5 text-ink-2">{state === 'denied' ? t('speak.recordDenied') : t('speak.recordNote')}</p>
    </div>
  );
};
