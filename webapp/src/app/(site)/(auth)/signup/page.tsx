import { ButtonLink } from "@/components/ButtonLink";
import { SignUpContainer } from "@/components/SignUpContainer";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function SignUpPage() {
  return (
    <Card className="[--card-spacing:--spacing(8)]">
      <CardHeader>
        <h1 className="text-3xl font-bold tracking-tight">Create account</h1>
      </CardHeader>
      <CardContent>
        <SignUpContainer />
      </CardContent>
      <CardFooter className="grid justify-items-start gap-3 border-t bg-muted/50 py-6">
        <p className="text-muted-foreground">Already have an account?</p>
        <ButtonLink href="/login" variant="outline">
          Log in
        </ButtonLink>
      </CardFooter>
    </Card>
  );
}
