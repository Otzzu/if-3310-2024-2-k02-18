import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

type FormData = {
  username: string;
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
};

const RegisterPage: React.FC = () => {
  const methods = useForm<FormData>({
    defaultValues: {
      username: "",
      email: "",
      name: "",
      password: "",
      confirmPassword: "",
    },
  });

  const {
    handleSubmit,
    formState: { errors },
    control,
    watch,
  } = methods;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
  };

  const password = watch("password");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      <header className="mb-8">
        <a href="/" className="text-4xl font-bold text-blue-600">
          Linkin<span className="text-white bg-blue-600 rounded px-2">Purry</span>
        </a>
      </header>
      <main className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <Form {...methods}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="username"
              control={control}
              rules={{ required: "Username is required." }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="text"
                      className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${
                        errors.username ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </FormControl>
                  <FormMessage>{errors.username?.message}</FormMessage>
                </FormItem>
              )}
            />

            <FormField
              name="email"
              control={control}
              rules={{
                required: "Email is required.",
                pattern: {
                  value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                  message: "Invalid email format.",
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="email"
                      className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </FormControl>
                  <FormMessage>{errors.email?.message}</FormMessage>
                </FormItem>
              )}
            />

            <FormField
              name="name"
              control={control}
              rules={{ required: "Full name is required." }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="text"
                      className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      }`}
                    />
                  </FormControl>
                  <FormMessage>{errors.name?.message}</FormMessage>
                </FormItem>
              )}
            />

            <FormField
              name="password"
              control={control}
              rules={{
                required: "Password is required.",
                minLength: { value: 8, message: "Password must be at least 8 characters." },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${
                          errors.password ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 flex items-center text-blue-500 font-semibold"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <FormMessage>{errors.password?.message}</FormMessage>
                </FormItem>
              )}
            />

            <FormField
              name="confirmPassword"
              control={control}
              rules={{
                required: "Please confirm your password.",
                validate: (value) => value === password || "Passwords do not match.",
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <input
                        {...field}
                        type={showConfirmPassword ? "text" : "password"}
                        className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm ${
                          errors.confirmPassword ? "border-red-500" : "border-gray-300"
                        }`}
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-3 flex items-center text-blue-500 font-semibold"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <FormMessage>{errors.confirmPassword?.message}</FormMessage>
                </FormItem>
              )}
            />

            <button
              type="submit"
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Agree and Join
            </button>
          </form>
        </Form>
      </main>
      <footer className="mt-8 text-gray-500 text-sm">
        <span>LinkinPurry © 2024</span>
      </footer>
    </div>
  );
};

export default RegisterPage;
