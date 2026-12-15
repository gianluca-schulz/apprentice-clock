import { AccountDetails } from "@/components/AccountDetails";
import { madeUpUser } from "@/lib/made-up-data";

export default function AccountPage() {
  return <AccountDetails user={madeUpUser} />;
}
