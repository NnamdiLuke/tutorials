import AuthLayout from "../../components/layout/AuthLayout";
import AuthForm from "../../features/auth/AuthForm";

export default function RegisterPage() {
  return (
    <AuthLayout>
      <AuthForm mode="register" />
    </AuthLayout>
  );
}
