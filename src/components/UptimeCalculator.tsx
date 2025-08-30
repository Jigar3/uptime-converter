import { useState, useCallback, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateDowntime, isValidUptimePercentage } from '@/lib/calculations';
import type { DowntimeResult } from '@/types';

interface UptimeCalculatorProps {
  onResultChange: (result: DowntimeResult | null) => void;
}

export function UptimeCalculator({ onResultChange }: UptimeCalculatorProps) {
  const [inputValue, setInputValue] = useState('99.99');
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    if (!inputValue.trim()) {
      setError(null);
      return null;
    }

    if (!isValidUptimePercentage(inputValue)) {
      setError('Please enter a valid percentage between 0 and 100');
      return null;
    }

    try {
      const uptimePercentage = parseFloat(inputValue);
      const downtimeResult = calculateDowntime(uptimePercentage);
      setError(null);
      return downtimeResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid input');
      return null;
    }
  }, [inputValue]);

  // Notify parent component of result changes
  useMemo(() => {
    onResultChange(result);
  }, [result, onResultChange]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }, []);

  return (
    <Card className="w-full max-w-md bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 transition-all duration-300 hover:shadow-lg">
      <CardHeader className="pb-4 sm:pb-6">
        <CardTitle className="flex items-center gap-2 text-blue-800 text-lg sm:text-xl">
          <span className="text-xl sm:text-2xl">🎯</span>
          Uptime Calculator
        </CardTitle>
        <CardDescription className="text-blue-600 text-sm sm:text-base">
          Enter an uptime percentage to see the equivalent downtime across different time periods
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="uptime-input" className="text-sm font-medium">
            Uptime Percentage
          </label>
          <div className="relative">
            <Input
              id="uptime-input"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="99.99"
              className={error ? 'border-red-500 focus:border-red-500' : ''}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              %
            </span>
          </div>
          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}
        </div>

        {result && (
          <div className="pt-2 space-y-2 bg-white/50 rounded-lg p-3 backdrop-blur-sm">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <span>✅</span> Uptime:
              </span>
              <span className="text-sm font-medium text-green-700">{result.uptimePercentage}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <span>❌</span> Downtime:
              </span>
              <span className="text-sm font-medium text-red-600">
                {result.downtimePercentage}%
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}