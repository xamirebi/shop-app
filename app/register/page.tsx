import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import RegisterForm from "../components/RegisterForm";

async function SignupPage() {
  const token = (await cookies()).get("session")?.value;
  if (token) redirect("/");

  return <RegisterForm />;
}
export default SignupPage;
