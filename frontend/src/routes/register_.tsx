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
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { ApiError, ErrBodyRes } from "@/api";
import { Link, useNavigate } from "react-router";

const isEmail = (str: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(str);
};

const formSchema = z
  .object({
    username: z
      .string()
      .min(1, { message: "Username is required." })
      .refine((val) => !isEmail(val), {
        message: "Username tidak boleh berupa email",
      }),
    email: z.string().min(1, { message: "Email is required." }).email({
      message: "Please enter a valid email address.",
    }),
    name: z.string().min(1, { message: "Name is required." }),
    password: z
      .string()
      .min(8, {
        message: "Password must be at least 8 characters.",
      })
      .max(10, { message: "Password must be less than 10 characters long." }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const query = useMutation({
    mutationFn: client.auth.register.bind(client.auth),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["self"] });
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        const res = err.body;
        if (!res.success && err.status >= 400 && err.status < 500) {
          const resErr = res as ErrBodyRes;

          if (resErr.error?.fieldErrors?.username) {
            form.setError("username", {
              message: resErr.error.fieldErrors.username,
            });
          }
          if (resErr.error?.fieldErrors?.email) {
            form.setError("email", {
              message: resErr.error.fieldErrors.email,
            });
          }
          if (resErr.error?.fieldErrors?.name) {
            form.setError("name", {
              message: resErr.error.fieldErrors.name,
            });
          }
          if (resErr.error?.fieldErrors?.password) {
            form.setError("password", {
              message: resErr.error.fieldErrors.password,
            });

            form.setError("confirmPassword", {
              message: resErr.error.fieldErrors.password,
            });
          }
        } else if (!res.success && err.status >= 500) {
          form.setError("username", {
            message: "Register error please try again later",
          });
          form.setError("email", {
            message: "Register error please try again later",
          });
          form.setError("name", {
            message: "Register error please try again later",
          });
          form.setError("password", {
            message: "Register error please try again later",
          });

          form.setError("confirmPassword", {
            message: "Register error please try again later",
          });
        }
      }
    },
  });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      name: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const { confirmPassword, ...bodyReq } = values;
      await query.mutateAsync({ requestBody: bodyReq });
      navigate("/");
      return;
    } catch (err) {}
  }

  return (
    <div className="min-h-screen bg-[#f3f2ef] px-4 sm:px-0 flex flex-col justify-center items-center">
      <header className="mb-8">
        <Link to="/" className="text-4xl font-bold text-linkedinBlue">
          Linkin
          <span className="text-white bg-linkedinBlue rounded px-2">Purry</span>
        </Link>
      </header>
      <main className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Username" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Full Name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        {...field}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm Password"
                        {...field}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="mt-4 w-full bg-linkedinBlue text-white text-lg py-6 rounded-full font-bold hover:bg-linkedinBlueHover transition"
            >
              Agree & Join
            </Button>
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
