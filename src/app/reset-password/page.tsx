import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Đặt lại mật khẩu</h2>
          <p className="mt-2 text-gray-600">
            Nhập mật khẩu mới sau khi mở link khôi phục từ email.
          </p>
        </div>

        <ResetPasswordForm />
      </div>
    </div>
  );
}
