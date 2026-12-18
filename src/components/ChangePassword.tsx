import {
  Alert,
  Button,
  Card,
  Description,
  FieldError,
  Input,
  Label,
  Spinner,
  TextField,
} from "@heroui/react";
import { KeyRound } from "lucide-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { authContext } from "../context/AuthContext";
import {
  changePasswordSchema,
  type changePasswordSchemaType,
} from "../schemas/auth.schema";
import { changePassword } from "../services/auth.services";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export default function ChangePassword() {
  const navigate = useNavigate();
  const { setToken } = useContext(authContext);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function changePasswordFn(formData: changePasswordSchemaType) {
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const response = await changePassword(formData);
      console.log("CHANGE PASSWORD RESPONSE:", response.data);

      if (response.data.success) {
        const newToken = response.data.data?.token;
        if (newToken) {
          localStorage.setItem("userToken", newToken);
          setToken(newToken);
        }

        const message =
          response.data.message || "Password updated successfully";
        setSuccessMsg(message);
        toast.success(message);

        setTimeout(() => {
          navigate("/home");
        }, 1500);
      }
    } catch (error) {
      if (isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update password";
        console.log("API ERROR:", error.response);
        setErrorMsg(message);
        toast.error(message);
      } else {
        console.error("UNEXPECTED ERROR:", error);
        setErrorMsg("Something went wrong");
        toast.error("Something went wrong");
      }
    }
  }

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<changePasswordSchemaType>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      password: "",
      newPassword: "",
    },
  });

  return (
    <Card className="mx-auto mt-10 w-full max-w-2xl rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <Card.Content className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-500">
            <KeyRound className="size-5" strokeWidth={2} />
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Change Password
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Keep your account secure by using a strong password.
            </p>
          </div>
        </div>

        {/* Form */}
        <form
          noValidate
          className="mt-6 space-y-5"
          onSubmit={handleSubmit(changePasswordFn)}
        >
          {/* Current Password */}
          <TextField
            isInvalid={Boolean(errors.password)}
            name="password"
            type="password"
            className="flex flex-col gap-1.5"
          >
            <Label className="text-sm font-semibold text-slate-800">
              Current password
            </Label>
            <Input
              type="password"
              {...register("password")}
              placeholder="Enter current password"
              className="h-11 w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 text-sm text-slate-800 shadow-none transition-colors placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
            />
            <FieldError>{errors.password?.message}</FieldError>
          </TextField>

          {/* New Password */}
          <TextField
            isInvalid={Boolean(errors.newPassword)}
            name="newPassword"
            type="password"
            className="flex flex-col gap-1.5"
          >
            <Label className="text-sm font-semibold text-slate-800">
              New password
            </Label>
            <Input
              type="password"
              {...register("newPassword")}
              placeholder="Enter new password"
              className="h-11 w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 text-sm text-slate-800 shadow-none transition-colors placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none"
            />
            <Description className="text-xs text-slate-500">
              At least 8 characters with uppercase, lowercase, number, and
              special character.
            </Description>
            <FieldError>{errors.newPassword?.message}</FieldError>
          </TextField>

          {successMsg && (
            <Alert className="bg-green-200" status="success">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>{successMsg}</Alert.Title>
              </Alert.Content>
            </Alert>
          )}

          {errorMsg && (
            <Alert className="bg-red-200" status="danger">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>{errorMsg}</Alert.Title>
              </Alert.Content>
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            isDisabled={isSubmitting}
            className="h-11 w-full rounded-xl bg-blue-400 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <Spinner size="sm" color="current" />
            ) : (
              "Update password"
            )}
          </Button>
        </form>
      </Card.Content>
    </Card>
  );
}