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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { client, queryClient } from "@/lib/cient";
import { ErrBodyRes } from "@/api";
import { useNavigate } from "react-router";

const formSchema = z.object({
  identifier: z.string().min(1, { message: "Identifier is required" }).email({
    message: "Please enter a valid email address.",
  }),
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
    mutationFn: client.auth.login,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["self"] });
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
    console.log(values);
    const res = await query.mutateAsync({
      requestBody: {
        identifier: values.identifier,
        password: values.password,
      },
    });

    if (!res.success) {
      const resErr = res as ErrBodyRes;

      form.setError("identifier", {
        message: resErr.error?.fieldErrors?.identifier || resErr.message,
      });
      form.setError("password", {
        message: resErr.error?.fieldErrors?.password || resErr.message,
      });

      return;
    }

    navigate("/");
    return;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <header className="mb-8">
        <a href="/" className="text-4xl font-bold text-blue-600">
          Linkin
          <span className="text-white bg-blue-600 rounded px-2">Purry</span>
        </a>
      </header>
      <main className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-2">Sign in</h1>
        <p className="text-sm text-gray-600 mb-6">
          Stay updated on your professional world
        </p>
        {/* <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-blue-500 font-semibold"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Sign in
          </button>
        </form> */}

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
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              Sign in
            </Button>
          </form>
        </Form>
        <div className="text-center mt-6 text-sm">
          New to LinkedIn?{" "}
          <a href="register" className="text-blue-600 font-semibold">
            Join now
          </a>
        </div>
      </main>
      <footer className="mt-8 text-gray-500 text-sm">
        <span>LinkinPurry © 2024</span>
      </footer>
    </div>
  );
};

export default LoginForm;
