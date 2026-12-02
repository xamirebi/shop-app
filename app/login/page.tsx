import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LoginForm from "../components/LoginForm";

async function LoginPage() {
  const token = (await cookies()).get("session")?.value;
  if (token) redirect("/");

  return <LoginForm />;
}
export default LoginPage;
