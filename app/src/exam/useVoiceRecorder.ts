import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export interface Clip {
  url: string;
  seconds: number;
}

/** 'off': the browser has no microphone for us, or lost it; the exam goes on without recordings. */
export type MicState = 'asking' | 'on' | 'off';

export interface VoiceRecorder {
  mic: MicState;
  /** What was recorded, by the part of the exam. Kept in this page only: nothing is sent anywhere. */
  clips: Record<string, Clip>;
  /** Asks for the microphone once, for the whole exam. */
  open: () => Promise<void>;
  begin: (part: string) => void;
  end: () => void;
  /** The exam is over: the microphone goes off, the recordings stay. */
  close: () => void;
  /** A new exam: the old recordings go. */
  clear: () => void;
}

export const useVoiceRecorder = (): VoiceRecorder => {
  const [mic, setMic] = useState<MicState>('asking');
  const [clips, setClips] = useState<Record<string, Clip>>({});
  const stream = useRef<MediaStream | null>(null);
  const current = useRef<{ part: string; rec: MediaRecorder } | null>(null);
  const urls = useRef<string[]>([]);
  const gone = useRef(false);
  /** Which exam a recording belongs to: the last one of an exam broken off ends after the recordings were cleared. */
  const exam = useRef(0);

  const open = useCallback(async () => {
    setMic('asking');
    try {
      const got = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (gone.current) return got.getTracks().forEach((t) => t.stop());
      stream.current = got;
      got.getTracks().forEach((t) => t.addEventListener('ended', () => setMic('off')));
      setMic('on');
    } catch {
      setMic('off');
    }
  }, []);

  const end = useCallback(() => {
    if (current.current?.rec.state === 'recording') current.current.rec.stop();
    current.current = null;
  }, []);

  const begin = useCallback(
    (part: string) => {
      if (!stream.current?.active || current.current?.part === part) return;
      end();
      try {
        const rec = new MediaRecorder(stream.current);
        const chunks: Blob[] = [];
        const from = Date.now();
        const mine = exam.current;
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = () => {
          if (gone.current || mine !== exam.current || !chunks.some((c) => c.size)) return;
          const url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
          urls.current.push(url);
          setClips((all) => ({ ...all, [part]: { url, seconds: Math.round((Date.now() - from) / 1000) } }));
        };
        rec.start();
        current.current = { part, rec };
      } catch {
        setMic('off');
      }
    },
    [end],
  );

  const close = useCallback(() => {
    end();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  }, [end]);

  const clear = useCallback(() => {
    exam.current++;
    urls.current.forEach((u) => URL.revokeObjectURL(u));
    urls.current = [];
    setClips({});
  }, []);

  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      close();
      urls.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [close]);

  return useMemo(() => ({ mic, clips, open, begin, end, close, clear }), [mic, clips, open, begin, end, close, clear]);
};
