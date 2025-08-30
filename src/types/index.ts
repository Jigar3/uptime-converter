export interface Duration {
  seconds: number;
  minutes: number;
  hours: number;
  days: number;
  formattedString: string;
}

export interface TimePeriod {
  name: string;
  displayName: string;
  totalDuration: Duration;
  downtime: Duration;
  totalSeconds: number;
}

export interface DowntimeResult {
  uptimePercentage: number;
  downtimePercentage: number;
  timePeriods: TimePeriod[];
  calculatedAt: Date;
}