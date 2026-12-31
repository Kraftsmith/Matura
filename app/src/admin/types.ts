// What the server gives the admin panel. Shared by the API and the app.

export interface DayCount {
  /** The day in Warsaw, "YYYY-MM-DD". */
  day: string;
  n: number;
}

export interface AdminPayments {
  /** People who met something closed for the first time in their life on that day, so nobody is in two bars. */
  paywall: DayCount[];
}

export interface AdminUsers {
  /** Accounts with a confirmed address by the day they were created: the last 30 days, the oldest first, today last. */
  signUps: DayCount[];
  /** Different people who were here on each of those days. */
  active: DayCount[];
  /** Different people over all of them: not the sum of the bars. */
  activePeople: number;
}
