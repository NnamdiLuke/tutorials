import AuthLayout from "../../components/layout/AuthLayout";
import AuthForm from "../../features/auth/AuthForm";

export default function LoginPage() {
  return (
    <AuthLayout>
      <AuthForm mode="login" />
    </AuthLayout>
  );
}
