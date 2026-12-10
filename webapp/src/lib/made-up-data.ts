// Made-up data for the screens. It lives in this one file, so it is easy to replace
// with the real API later.

// Error texts the forms can show. Only used to look at the states on /kit.
// The real texts come from the form code later.
export const madeUpErrors = {
  signInForm: "Wrong email or password.",
  noConnection: "Could not reach the server. Try again in a moment.",
  email: "Enter a valid email address.",
  password: "The password needs at least 8 characters.",
  name: "Enter a name with 1 to 32 characters.",
  emailTaken: "This email is already registered. Log in instead.",
  reportTitle: "Give the report a title.",
  reportDescription: "Write at least one sentence about your day.",
  saveFailed: "The report could not be saved. Try again.",
  loadFailed: "Could not load your reports.",
};

// "Today" for the app screens. In the real app, the date comes from the browser.
export const madeUpToday = "Thursday 3 December";

export type MadeUpReport = { id: string; date: string; title: string };

// All reports, newest first, grouped by month (for the list of reports).
export const madeUpReportGroups: { month: string; reports: MadeUpReport[] }[] = [
  {
    month: "December 2026",
    reports: [
      { id: "1", date: "Wed 2 Dec", title: "Tests for the CORS settings" },
      { id: "2", date: "Tue 1 Dec", title: "Docker Compose with live reload" },
    ],
  },
  {
    month: "November 2026",
    reports: [
      { id: "3", date: "Mon 30 Nov", title: "Set up the webapp" },
      { id: "4", date: "Fri 27 Nov", title: "Registration and login in the backend" },
      { id: "5", date: "Thu 26 Nov", title: "Password hashing with bcrypt" },
      { id: "6", date: "Wed 25 Nov", title: "Database models and migrations" },
      { id: "7", date: "Tue 24 Nov", title: "First FastAPI endpoints" },
    ],
  },
];

// The latest three reports, for the app home. They come from the groups above, so the data exists once.
export const madeUpReports: MadeUpReport[] = madeUpReportGroups
  .flatMap((group) => group.reports)
  .slice(0, 3);

// The steps under "How it works" on the landing page.
export const howItWorks = [
  "Create an account.",
  "Write your report at the end of the day.",
  "Find every earlier report in one list.",
];
