import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/client";
import { ApiError, ErrBodyRes } from "@/api";
import { Link, useNavigate } from "react-router";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  identifier: z.string().min(1, { message: "Identifier is required" }),
  // .email({
  //   message: "Please enter a valid email address.",
  // })
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long.",
    })
    .max(10, { message: "Password must be less than 10 characters long." }),
});

const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const query = useMutation({
    mutationFn: client.auth.login.bind(client.auth),
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ["self"] });
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        const res = err.body;
        if (!res.success && err.status >= 400 && err.status < 500) {
          const resErr = res as ErrBodyRes;

          if (resErr.error?.fieldErrors?.identifier) {
            form.setError("identifier", {
              message: resErr.error.fieldErrors.identifier,
            });
          }
          if (resErr.error?.fieldErrors?.password) {
            form.setError("password", {
              message: resErr.error.fieldErrors.password,
            });
          }
        } else if (!res.success && err.status >= 500) {
          form.setError("identifier", {
            message: "Login error please try again later",
          });
          form.setError("password", {
            message: "Login error please try again later",
          });
        }
      }
    },
  });
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await query.mutateAsync({
        requestBody: {
          identifier: values.identifier,
          password: values.password,
        },
      });
      navigate("/");
      return;
    } catch (error) {}
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 sm:px-0 justify-center bg-[#f3f2ef]">
      <header className="mb-8">
        <Link to="/" className="text-4xl font-bold text-linkedinBlue">
          Linkin
          <span className="text-white bg-linkedinBlue rounded-md px-2">
            Purry
          </span>
        </Link>
      </header>
      <main className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2">Sign in</h1>
        <p className="text-sm text-gray-600 mb-6">
          Stay updated on your professional world
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="identifier"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email or Username</FormLabel>
                  <FormControl>
                    <Input placeholder="Email or Username" {...field} />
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
                        className="absolute justify-center inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground"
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
            <Button
              type="submit"
              className="mt-4 w-full bg-linkedinBlue text-white text-lg py-6 rounded-full font-bold hover:bg-linkedinBlueHover transition"
            >
              Sign in
            </Button>
          </form>
        </Form>
        <div className="text-center mt-6 text-sm">
          New to LinkedIn?{" "}
          <Link to="/register" className="text-linkedinBlue font-semibold">
            Join now
          </Link>
        </div>
      </main>
      <footer className="mt-8 text-gray-500 text-sm">
        <span>LinkinPurry © 2024</span>
      </footer>
    </div>
  );
};

export default LoginForm;
