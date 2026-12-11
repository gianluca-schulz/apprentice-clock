import { AppHome } from "@/components/AppHome";
import { madeUpReports, madeUpToday } from "@/lib/made-up-data";

export default function AppHomePage() {
  return (
    <AppHome
      dateText={madeUpToday}
      todayTitle={null}
      reports={madeUpReports}
    />
  );
}
