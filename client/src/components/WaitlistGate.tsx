import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Check, ArrowRight, Loader2 } from "lucide-react";

const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  email: z.string().email("Please enter a valid email"),
  language: z.enum(["en", "fr"]),
});

type SignupForm = z.infer<typeof signupSchema>;

interface WaitlistGateProps {
  onSuccess: () => void;
}

export default function WaitlistGate({ onSuccess }: WaitlistGateProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [userName, setUserName] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      email: "",
      language: "en",
    },
  });

  const selectedLanguage = watch("language");

  const signupMutation = useMutation({
    mutationFn: async (data: SignupForm) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: (_, variables) => {
      setUserName(variables.firstName);
      setStep("success");
      localStorage.setItem("kyn_waitlist_completed", "true");
    },
  });

  const onSubmit = (data: SignupForm) => {
    signupMutation.mutate(data);
  };

  const handleAccessGuide = () => {
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <AnimatePresence mode="wait">
          {step === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-6">
                <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
                  KYN
                </p>
                <h1 className="text-3xl md:text-4xl font-light tracking-tight">
                  THE SKIN INTELLIGENCE GUIDE
                </h1>
                <p className="text-muted-foreground font-light">
                  A comprehensive, science-backed approach to understanding your skin.
                  Enter your details to access the complete guide.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-xs uppercase tracking-wide text-muted-foreground">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      {...register("firstName")}
                      placeholder="Your first name"
                      className="border-border rounded-none focus:ring-0 focus:border-foreground"
                      data-testid="input-firstname"
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-500">{errors.firstName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs uppercase tracking-wide text-muted-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="your@email.com"
                      className="border-border rounded-none focus:ring-0 focus:border-foreground"
                      data-testid="input-email"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wide text-muted-foreground">
                      Language Preference
                    </Label>
                    <div className="flex gap-3">
                      <label className="flex-1">
                        <input
                          type="radio"
                          value="en"
                          {...register("language")}
                          className="sr-only"
                        />
                        <div
                          className={`py-3 text-center border cursor-pointer transition-colors ${
                            selectedLanguage === "en"
                              ? "border-foreground bg-foreground text-background"
                              : "border-border hover:border-foreground/30"
                          }`}
                          data-testid="language-en"
                        >
                          <span className="text-sm">English</span>
                        </div>
                      </label>
                      <label className="flex-1">
                        <input
                          type="radio"
                          value="fr"
                          {...register("language")}
                          className="sr-only"
                        />
                        <div
                          className={`py-3 text-center border cursor-pointer transition-colors ${
                            selectedLanguage === "fr"
                              ? "border-foreground bg-foreground text-background"
                              : "border-border hover:border-foreground/30"
                          }`}
                          data-testid="language-fr"
                        >
                          <span className="text-sm">Français</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>

                {signupMutation.isError && (
                  <p className="text-xs text-red-500 text-center">
                    Something went wrong. Please try again.
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full btn-minimal rounded-none py-6"
                  disabled={signupMutation.isPending}
                  data-testid="button-submit-waitlist"
                >
                  {signupMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Access the Guide
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>

              <p className="text-xs text-muted-foreground text-center">
                By signing up, you agree to receive skincare education content from KYN.
                Unsubscribe anytime.
              </p>
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12 text-center"
            >
              <div className="space-y-6">
                <div className="w-16 h-16 border border-foreground mx-auto flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-light tracking-tight">
                  WELCOME, {userName.toUpperCase()}
                </h2>
                <p className="text-muted-foreground font-light">
                  You now have full access to The Skin Intelligence Guide.
                  Begin your journey to understanding your skin.
                </p>
              </div>

              <Button
                onClick={handleAccessGuide}
                className="btn-minimal rounded-none py-6 px-12"
                data-testid="button-enter-guide"
              >
                Enter the Guide
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
