import { ButtonLink } from "@/components/Button";
import { SignUpForm } from "@/components/SignUpForm";

export default function SignUpPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Create account</h1>
      <div className="mt-8">
        <SignUpForm />
      </div>
      <p className="mt-10 text-muted-foreground">Already have an account?</p>
      <ButtonLink href="/login" variant="secondary" className="mt-3">
        Log in
      </ButtonLink>
    </>
  );
}
