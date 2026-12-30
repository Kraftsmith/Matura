import Anthropic from '@anthropic-ai/sdk';

// The only place that talks to the AI provider. It gets a task and a text, never a name, an address or an id of a person.

const MODEL = 'claude-opus-5-6';
/** One answer takes well under a minute; two tries still fit in the 300 seconds of a function. */
const TIMEOUT_MS = 100_000;
const MAX_TOKENS = 16_000;

export const aiReady = (): boolean => !!process.env.ANTHROPIC_API_KEY;

export interface AiQuestion {
  system: string;
  user: string;
  /** JSON Schema of the answer. */
  schema: Record<string, unknown>;
}

/** The parsed answer and the model that gave it. Throws when there is none to use: no connection, a refusal, an answer cut short. */
export const askForJson = async ({ system, user, schema }: AiQuestion): Promise<{ value: unknown; model: string }> => {
  const client = new Anthropic({ timeout: TIMEOUT_MS, maxRetries: 0 });
  const answer = await client.beta.messages.create({
    model: process.env.WRITING_AI_MODEL || MODEL,
    max_tokens: MAX_TOKENS,
    // A request the model declines by mistake goes to another one within the same call.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
    system,
    messages: [{ role: 'user', content: user }],
  });
  if (answer.stop_reason !== 'end_turn') throw new Error(`ai_${answer.stop_reason}`);
  const text = answer.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
  return { value: JSON.parse(text) as unknown, model: answer.model };
};
