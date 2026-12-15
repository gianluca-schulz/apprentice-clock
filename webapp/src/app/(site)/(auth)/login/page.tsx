import { ButtonLink } from "@/components/Button";
import { SignInForm } from "@/components/SignInForm";

export default function LoginPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Log in</h1>
      <div className="mt-8">
        <SignInForm />
      </div>
      <p className="mt-10 text-muted-foreground">No account yet?</p>
      <ButtonLink href="/signup" variant="secondary" className="mt-3">
        Create account
      </ButtonLink>
    </>
  );
}
