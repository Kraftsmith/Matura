// What the server gives the admin panel. Shared by the API and the app.

export interface DayCount {
  /** The day in Warsaw, "YYYY-MM-DD". */
  day: string;
  n: number;
}

export interface AdminUsers {
  /** Accounts with a confirmed address by the day they were created: the last 30 days, the oldest first, today last. */
  signUps: DayCount[];
}
