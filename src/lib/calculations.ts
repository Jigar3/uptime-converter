import type { Duration, TimePeriod, DowntimeResult } from '@/types';

const TIME_PERIODS = {
  day: { name: 'day', displayName: 'Per Day', seconds: 24 * 60 * 60 },
  week: { name: 'week', displayName: 'Per Week', seconds: 7 * 24 * 60 * 60 },
  month: { name: 'month', displayName: 'Per Month (30 days)', seconds: 30 * 24 * 60 * 60 },
  year: { name: 'year', displayName: 'Per Year (365 days)', seconds: 365 * 24 * 60 * 60 },
} as const;

export function formatDuration(totalSeconds: number): Duration {
  const days = Math.floor(totalSeconds / (24 * 60 * 60));
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  // Create formatted string with abbreviations based on the largest unit
  let formattedString = '';
  if (days > 0) {
    formattedString = `${days}d`;
    if (hours > 0) formattedString += ` ${hours}hr`;
  } else if (hours > 0) {
    formattedString = `${hours}hr`;
    if (minutes > 0) formattedString += ` ${minutes}m`;
  } else if (minutes > 0) {
    formattedString = `${minutes}m`;
    if (seconds > 0) formattedString += ` ${seconds}s`;
  } else {
    formattedString = `${seconds}s`;
  }

  return {
    days,
    hours,
    minutes,
    seconds,
    formattedString,
  };
}

export function calculateDowntime(uptimePercentage: number): DowntimeResult {
  if (uptimePercentage < 0 || uptimePercentage > 100) {
    throw new Error('Uptime percentage must be between 0 and 100');
  }

  const downtimePercentage = 100 - uptimePercentage;
  const downtimeDecimal = downtimePercentage / 100;

  const timePeriods: TimePeriod[] = Object.values(TIME_PERIODS).map(period => {
    const totalSeconds = period.seconds;
    const downtimeSeconds = totalSeconds * downtimeDecimal;

    return {
      name: period.name,
      displayName: period.displayName,
      totalDuration: formatDuration(totalSeconds),
      downtime: formatDuration(downtimeSeconds),
      totalSeconds: totalSeconds,
    };
  });

  return {
    uptimePercentage,
    downtimePercentage,
    timePeriods,
    calculatedAt: new Date(),
  };
}

export function isValidUptimePercentage(value: string): boolean {
  const num = parseFloat(value);
  return !isNaN(num) && num >= 0 && num <= 100;
}