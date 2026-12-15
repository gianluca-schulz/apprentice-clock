import type { ComponentProps } from "react";
import { Button } from "@/components/Button";
import { FormMessage } from "@/components/FormMessage";
import type { madeUpUser } from "@/lib/made-up-data";

type AccountDetailsProps = {
  // The person, or null if it could not be loaded.
  user: typeof madeUpUser | null;
  // If set, the account could not be loaded.
  error?: string;
  // Props for the "Log out" button, for example onClick. The code that logs out is added later.
  logOutProps?: ComponentProps<typeof Button>;
};

// Only the look of the account screen. The page gives it the data.
export function AccountDetails({ user, error, logOutProps }: AccountDetailsProps) {
  return (
    <>
      <h1 className="text-3xl font-bold">Account</h1>

      <div className="mt-8">
        {error ? (
          <FormMessage>{error}</FormMessage>
        ) : (
          user && (
            // A description list: each term (dt) belongs to the value (dd) after it.
            <dl className="grid gap-4 rounded-xl border-2 border-input bg-panel p-6">
              <div>
                <dt className="text-sm font-semibold text-muted-foreground">Name</dt>
                <dd>
                  {user.firstName} {user.lastName}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-muted-foreground">Email</dt>
                <dd className="break-all">{user.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-muted-foreground">Member since</dt>
                <dd>{user.memberSince}</dd>
              </div>
            </dl>
          )
        )}
      </div>

      {/* Log out always shows, even if the account could not be loaded, so people can always leave. */}
      <div className="mt-12 border-t-2 border-line pt-8">
        <Button variant="secondary" {...logOutProps}>
          Log out
        </Button>
      </div>
    </>
  );
}
