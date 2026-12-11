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
  accountLoadFailed: "Could not load your account.",
};

// The person who is logged in, for the account screen. The real data comes from GET /auth/me.
export const madeUpUser = {
  firstName: "Gianluca",
  lastName: "Schulz",
  email: "gianluca@example.com",
  memberSince: "27 November 2026",
};

// "Today" for the app screens. In the real app, the date comes from the browser.
export const madeUpToday = "Thursday 3 December";

export type MadeUpReport = {
  id: string;
  date: string;
  title: string;
  description: string;
  year: number;
  // 1 = January, 12 = December.
  month: number;
  // The day of the month.
  day: number;
};

export type MadeUpReportGroup = { month: string; reports: MadeUpReport[] };

const topics = [
  "Tests for the CORS settings",
  "Docker Compose with live reload",
  "Set up the webapp",
  "Registration and login in the backend",
  "Password hashing with bcrypt",
  "Database models and migrations",
  "First FastAPI endpoints",
  "Reading the Next.js docs",
  "Pull request review with Max",
  "Fixing a failing CI check",
  "Planning the report screens",
  "Writing the data model",
];

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const monthShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const weekdayShort = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Makes about 36 reports on workdays, newest first, from 2 December 2026 going back.
// Some days have no report on purpose. All of this is made up. The real reports come from the backend.
function makeReports(): MadeUpReport[] {
  const reports: MadeUpReport[] = [];
  const day = new Date(Date.UTC(2026, 11, 2));
  let workday = 0;
  while (reports.length < 36) {
    const weekday = day.getUTCDay();
    if (weekday !== 0 && weekday !== 6) {
      workday += 1;
      if (workday % 5 !== 4) {
        const index = reports.length;
        const title = topics[index % topics.length];
        reports.push({
          id: String(index + 1),
          date: `${weekdayShort[weekday]} ${day.getUTCDate()} ${monthShort[day.getUTCMonth()]}`,
          title: index >= topics.length ? `${title}, part 2` : title,
          description: `Worked on: ${title.toLowerCase()}. Wrote down what I learned and what is still open.`,
          year: day.getUTCFullYear(),
          month: day.getUTCMonth() + 1,
          day: day.getUTCDate(),
        });
      }
    }
    day.setUTCDate(day.getUTCDate() - 1);
  }
  return reports;
}

// Every report, newest first.
export const madeUpAllReports: MadeUpReport[] = makeReports();

// The days of the last 30 days (before today) that have no report yet, newest first.
// The person can choose one of them to write a report for a past day.
export const madeUpFreeDays: { value: string; label: string }[] = (() => {
  const reported = new Set(madeUpAllReports.map((r) => `${r.year}-${r.month}-${r.day}`));
  const days: { value: string; label: string }[] = [];
  const day = new Date(Date.UTC(2026, 11, 2));
  for (let i = 0; i < 30; i++) {
    const key = `${day.getUTCFullYear()}-${day.getUTCMonth() + 1}-${day.getUTCDate()}`;
    if (!reported.has(key)) {
      days.push({
        value: day.toISOString().slice(0, 10),
        label: `${weekdayShort[day.getUTCDay()]} ${day.getUTCDate()} ${monthShort[day.getUTCMonth()]}`,
      });
    }
    day.setUTCDate(day.getUTCDate() - 1);
  }
  return days;
})();

// Years and months that have at least one report, for the filter.
export const madeUpYears = [...new Set(madeUpAllReports.map((report) => report.year))];

export const monthOptions = monthNames.map((name, index) => ({ value: index + 1, name }));

// Groups reports (newest first) by month, for example "December 2026".
// The real grouping comes later, from the real dates of the reports.
export function groupByMonth(reports: MadeUpReport[]): MadeUpReportGroup[] {
  const groups: MadeUpReportGroup[] = [];
  for (const report of reports) {
    const label = `${monthNames[report.month - 1]} ${report.year}`;
    const last = groups[groups.length - 1];
    if (last && last.month === label) {
      last.reports.push(report);
    } else {
      groups.push({ month: label, reports: [report] });
    }
  }
  return groups;
}

// All reports, grouped by month (for the list of reports).
export const madeUpReportGroups: MadeUpReportGroup[] = groupByMonth(madeUpAllReports);

// Finds one report by its id. The real API call (GET /reports/{id}) replaces this later.
export function getMadeUpReport(id: string): MadeUpReport | undefined {
  return madeUpAllReports.find((report) => report.id === id);
}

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
