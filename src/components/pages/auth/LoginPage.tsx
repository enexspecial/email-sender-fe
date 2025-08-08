import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginSchema } from "@/utils/validation";
import { useAppStore } from "@/store/useAppStore";

import { Mail, Lock, Eye, EyeOff } from "lucide-react";

type LoginFormData = {
  email: string;
  password: string;
};

// Mock user data for testing
const mockUser = {
  id: "1",
  email: "demo@emailsender.com",
  firstName: "Demo",
  lastName: "User",
  role: "admin" as const,
  avatar: undefined,
  createdAt: new Date(),
  lastLogin: new Date(),
};

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { setUser, setToken, setAuthenticated, addNotification } =
    useAppStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      // Mock authentication - accept any valid email/password
      if (data.email && data.password.length >= 6) {
        // Update mock user with provided email
        const userToLogin = {
          ...mockUser,
          email: data.email,
        };

        // Simulate successful login
        setUser(userToLogin);
        setToken("mock-jwt-token");
        setAuthenticated(true);

        addNotification({
          type: "success",
          title: "Login Successful",
          message: `Welcome back, ${userToLogin.firstName}!`,
        });

        router.push("/dashboard");
      } else {
        throw new Error(
          "Please enter a valid email and password (minimum 6 characters)"
        );
      }
    } catch (error: unknown) {
      addNotification({
        type: "error",
        title: "Login Failed",
        message: error instanceof Error ? error.message : "Invalid email or password",
      });
    } finally {
      setIsLoading(false);
    }
  };

    return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-50">
      {/* Left side - Marketing content */}
      <div className="hidden lg:flex lg:w-2/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative z-10 flex flex-col justify-center px-8 text-white">
          <div className="max-w-sm">
            <div className="flex items-center mb-6">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mr-3">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">EmailSender</h1>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Transform Your Email Marketing</h2>
            <p className="text-sm text-white/90 mb-6 leading-relaxed">
              Professional bulk email campaigns with advanced analytics,
              automation, and deliverability tracking.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-white/80 mr-3 flex-shrink-0"></div>
                <span className="text-sm text-white/90">Advanced Analytics & Reporting</span>
              </div>
              <div className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-white/80 mr-3 flex-shrink-0"></div>
                <span className="text-sm text-white/90">Professional Email Templates</span>
              </div>
              <div className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-white/80 mr-3 flex-shrink-0"></div>
                <span className="text-sm text-white/90">99.9% Deliverability Rate</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-16 right-16 h-24 w-24 rounded-full bg-white/10 blur-xl"></div>
        <div className="absolute bottom-16 left-16 h-20 w-20 rounded-full bg-white/10 blur-xl"></div>
        <div className="absolute top-1/2 right-8 h-12 w-12 rounded-full bg-white/10 blur-lg"></div>
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-12 bg-white">
        {/* Mobile header */}
        <div className="lg:hidden text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mr-3 shadow-lg">
              <Mail className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">EmailSender</h1>
          </div>
          <p className="text-sm text-gray-600">
            Professional email marketing platform
          </p>
        </div>

        <div className="max-w-md w-full mx-auto space-y-8">
          <div className="text-center">
            <div className="lg:hidden mx-auto h-12 w-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg mb-4">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <h2 className="mt-6 lg:mt-0 text-3xl font-bold text-gray-900">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Welcome back to EmailSender
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Login</h3>
              <p className="text-sm text-gray-600">
                Enter your credentials to access your account
              </p>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email address
                  </label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    leftIcon={<Mail className="h-4 w-4 text-gray-400" />}
                    error={errors.email?.message}
                    className="h-12 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    {...register("email")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    leftIcon={<Lock className="h-4 w-4 text-gray-400" />}
                    rightIcon={
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    }
                    error={errors.password?.message}
                    className="h-12 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    {...register("password")}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                    <label
                      htmlFor="remember-me"
                      className="ml-2 block text-sm text-gray-900"
                    >
                      Remember me
                    </label>
                  </div>

                  <div className="text-sm">
                    <Link
                      href="/forgot-password"
                      className="font-medium text-primary hover:text-primary/80"
                    >
                      Forgot your password?
                    </Link>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 rounded-lg"
                  loading={isLoading}
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign in"}
                </Button>
              </form>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Button variant="outline" className="w-full h-10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>

                  <Button variant="outline" className="w-full h-10">
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </Button>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/signup"
                    className="font-medium text-primary hover:text-primary/80"
                  >
                    Sign up
                  </Link>
                </p>
              </div>

              {/* Demo credentials hint */}
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-xs text-blue-700 text-center">
                  <strong>Demo Mode:</strong> Use any valid email and password
                  (6+ characters) to login
                </p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
