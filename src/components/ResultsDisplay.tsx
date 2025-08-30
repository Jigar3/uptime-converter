import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Check } from 'lucide-react';
import type { DowntimeResult, TimePeriod } from '@/types';

interface ResultsDisplayProps {
  result: DowntimeResult | null;
}

function TimePeriodCard({ period }: { period: TimePeriod }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${period.displayName}: ${period.downtime.formattedString}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Get card styling and emoji based on time period
  const getCardStyling = () => {
    switch (period.name) {
      case 'day':
        return {
          emoji: '☀️',
          bgColor: 'bg-gradient-to-br from-amber-50 to-orange-100',
          borderColor: 'border-amber-200',
          textColor: 'text-amber-800',
          accentColor: 'text-amber-600'
        };
      case 'week':
        return {
          emoji: '📅',
          bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-100',
          borderColor: 'border-blue-200',
          textColor: 'text-blue-800',
          accentColor: 'text-blue-600'
        };
      case 'month':
        return {
          emoji: '🗓️',
          bgColor: 'bg-gradient-to-br from-green-50 to-emerald-100',
          borderColor: 'border-green-200',
          textColor: 'text-green-800',
          accentColor: 'text-green-600'
        };
      case 'year':
        return {
          emoji: '🎯',
          bgColor: 'bg-gradient-to-br from-purple-50 to-violet-100',
          borderColor: 'border-purple-200',
          textColor: 'text-purple-800',
          accentColor: 'text-purple-600'
        };
      default:
        return {
          emoji: '⏱️',
          bgColor: 'bg-gradient-to-br from-gray-50 to-slate-100',
          borderColor: 'border-gray-200',
          textColor: 'text-gray-800',
          accentColor: 'text-gray-600'
        };
    }
  };

  const styling = getCardStyling();

  return (
    <Card className={`${styling.bgColor} ${styling.borderColor} transition-all duration-300 hover:scale-105 hover:shadow-lg`}>
      <CardHeader className="pb-3 sm:pb-4">
        <CardTitle className={`text-sm sm:text-base flex items-center justify-between ${styling.textColor}`}>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-lg sm:text-xl">{styling.emoji}</span>
            <span className="truncate">{period.displayName}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className={`h-6 w-6 sm:h-7 sm:w-7 p-0 hover:${styling.bgColor} transition-all duration-200 flex-shrink-0`}
          >
            {copied ? (
              <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-green-600" />
            ) : (
              <Copy className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${styling.accentColor}`} />
            )}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 sm:space-y-3 pt-0">
        <div className="text-center">
          <div className={`text-lg sm:text-2xl font-bold ${styling.accentColor} mb-1`}>
            {period.downtime.formattedString}
          </div>
          <div className="text-xs text-muted-foreground">
            downtime
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  const [allCopied, setAllCopied] = useState(false);

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          Enter an uptime percentage to see downtime calculations
        </p>
      </div>
    );
  }

  const handleCopyAll = async () => {
    const summary = `Uptime: ${result.uptimePercentage}% | Downtime: ${result.downtimePercentage}%\n\n` +
      result.timePeriods.map(period => 
        `${period.displayName}: ${period.downtime.formattedString}`
      ).join('\n');
    
    await navigator.clipboard.writeText(summary);
    setAllCopied(true);
    setTimeout(() => setAllCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-semibold flex items-center gap-2">
          <span className="text-2xl sm:text-3xl">⚡</span>
          Downtime Breakdown
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyAll}
          className="gap-2 hover:scale-105 transition-all duration-200 self-start sm:self-auto"
        >
          {allCopied ? (
            <>
              <Check className="h-4 w-4 text-green-600" />
              <span className="text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span className="hidden sm:inline">Copy All</span>
              <span className="sm:hidden">Copy</span>
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 animate-in fade-in duration-500">
        {result.timePeriods.map((period, index) => (
          <div key={period.name} style={{ animationDelay: `${index * 100}ms` }} className="animate-in slide-in-from-bottom-4 duration-500">
            <TimePeriodCard period={period} />
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-muted-foreground mt-8">
        <p>
          Calculated on {result.calculatedAt.toLocaleString()}
        </p>
        <p className="mt-1">
          Based on {result.uptimePercentage}% uptime ({result.downtimePercentage}% downtime)
        </p>
      </div>
    </div>
  );
}