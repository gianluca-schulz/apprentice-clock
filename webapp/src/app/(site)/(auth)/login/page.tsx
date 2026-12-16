import { ButtonLink } from "@/components/ButtonLink";
import { SignInContainer } from "@/components/SignInContainer";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <Card className="[--card-spacing:--spacing(8)]">
      <CardHeader>
        <h1 className="text-3xl font-bold tracking-tight">Log in</h1>
      </CardHeader>
      <CardContent>
        <SignInContainer />
      </CardContent>
      <CardFooter className="grid justify-items-start gap-3 border-t bg-muted/50 py-6">
        <p className="text-muted-foreground">No account yet?</p>
        <ButtonLink href="/signup" variant="outline">
          Create account
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}
