// What the server gives the admin panel. Shared by the API and the app.

/** What a learner has in one module, in numbers only: enough to say which tasks are done (people.ts), no answer and no text. */
export interface ModuleResults {
  /** The best result of the whole test, in percent. */
  test?: number;
  /** Test questions answered right. */
  right: string[];
  /** The best result of each set or exercise, in percent. */
  listening: Record<string, number>;
  reading: Record<string, number>;
  exercises: Record<string, number>;
  /** How many of its four points the learner has marked, by oral task. */
  speaking: Record<string, number>;
  /** Words in each text, by writing task. */
  essays: Record<string, number>;
  /** Words in the single text of a module from before there were writing tasks. */
  essay?: number;
}

/** One account of the table. */
export interface AdminPerson {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
  /** ISO moment. */
  signedUp: string;
  /** ISO moment; null for whoever has never been here. */
  lastActive: string | null;
  /** Mock exams finished, written and oral, the repeated ones too. */
  exams: number;
  level?: 'podstawowa' | 'rozszerzona';
  /** By module id. The browser has the course to count the tasks with. */
  modules: Record<string, ModuleResults>;
}

/** One mail to one person. What it said is not kept anywhere. */
export interface AdminMail {
  id: string;
  /** English, whatever language the mail was in. */
  name: string;
  email: string;
  /** ISO moment. */
  sentAt: string;
  status: 'sent' | 'delivered' | 'clicked' | 'failed';
  /** Only with "failed". */
  reason?: string;
}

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
