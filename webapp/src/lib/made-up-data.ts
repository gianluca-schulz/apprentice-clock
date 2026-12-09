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

// Earlier reports, newest first.
export type MadeUpReport = { id: string; date: string; title: string };

export const madeUpReports: MadeUpReport[] = [
  { id: "1", date: "Wed 2 Dec", title: "Tests for the CORS settings" },
  { id: "2", date: "Tue 1 Dec", title: "Docker Compose with live reload" },
  { id: "3", date: "Mon 30 Nov", title: "Set up the webapp" },
];

// The steps under "How it works" on the landing page.
export const howItWorks = [
  "Create an account.",
  "Write your report at the end of the day.",
  "Find every earlier report in one list.",
];
