import React from 'react';
import { Button, Card } from '../components/ui';

/** What stands in place of a page until its data is here. */
export const AdminState: React.FC<{ failed: boolean; onRetry?: () => void }> = ({ failed, onRetry }) =>
  failed ? (
    <Card role="alert" className="grid justify-items-start gap-4">
      <p>The data did not load.</p>
      <Button onClick={onRetry}>Try again</Button>
    </Card>
  ) : (
    <p role="status" className="text-ink-2">
      Loading…
    </p>
  );
