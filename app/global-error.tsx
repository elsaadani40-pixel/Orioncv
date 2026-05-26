'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html>
      <body>
        <div className="p-6 text-center">
          <h2 className="text-xl font-bold text-red-600">حدث خطأ غير متوقع</h2>
          <p className="mt-2 text-gray-600">{error.message}</p>
          <button onClick={reset} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">حاول مرة أخرى</button>
        </div>
      </body>
    </html>
  );
}
