import { useState, useCallback } from 'react';
import { Layout } from '@/components/Layout';
import { UptimeCalculator } from '@/components/UptimeCalculator';
import { ResultsDisplay } from '@/components/ResultsDisplay';
import type { DowntimeResult } from '@/types';

function App() {
  const [result, setResult] = useState<DowntimeResult | null>(null);

  const handleResultChange = useCallback((newResult: DowntimeResult | null) => {
    setResult(newResult);
  }, []);

  return (
    <Layout>
      <div className="space-y-6 sm:space-y-8">
        <div className="flex justify-center px-2">
          <UptimeCalculator onResultChange={handleResultChange} />
        </div>
        
        <div className="w-full">
          <ResultsDisplay result={result} />
        </div>
      </div>
    </Layout>
  );
}

export default App;
