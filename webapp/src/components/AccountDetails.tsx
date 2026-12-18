import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/FormMessage";
import { Card, CardContent } from "@/components/ui/card";
import type { User } from "@/lib/api";

type AccountDetailsProps = {
  // The person, or null if it could not be loaded.
  user: User | null;
  // If set, the account could not be loaded.
  error?: string;
  // Props for the "Log out" button, for example onClick. The code that logs out is added later.
  logOutProps?: ComponentProps<typeof Button>;
};

// Only the look of the account screen. The page gives it the data.
export function AccountDetails({ user, error, logOutProps }: AccountDetailsProps) {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold tracking-tight">Account</h1>

      {error ? (
        <FormMessage>{error}</FormMessage>
      ) : (
        user && (
          <Card>
            <CardContent>
              {/* A description list: each term (dt) belongs to the value (dd) after it. */}
              <dl className="grid gap-4">
                <div>
                  <dt className="text-sm font-semibold text-muted-foreground">Name</dt>
                  <dd>
                    {user.first_name} {user.last_name}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-muted-foreground">Email</dt>
                  <dd className="break-all">{user.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-muted-foreground">Member since</dt>
                  <dd>
                    {new Date(user.created_at).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        )
      )}

      {/* Log out always shows, even if the account could not be loaded, so people can always leave. */}
      <div>
        <Button type="button" variant="outline" {...logOutProps}>
          Log out
        </Button>
      </div>
    </div>
  );
}
