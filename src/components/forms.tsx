"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Truck, Headset, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { sendContact } from "@/app/actions/messages";
const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  subject: z.string().min(1),
  message: z.string().trim().min(10).max(3000),
});
type ContactValues = z.infer<typeof contactSchema>;
export function ContactForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ContactValues>();
  const [opened, setOpened] = useState(false);
  const submit = async (values: ContactValues) => {
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (
          key === "name" ||
          key === "email" ||
          key === "subject" ||
          key === "message"
        )
          setError(key, { message: issue.message });
      }
      return;
    }
    const response = await sendContact(result.data);
    setOpened(response.ok);
    if (!response.ok)
      setError("message", { message: "Unable to send. Please try again." });
  };
  return (
    <div className="panel">
      <h2 style={{ fontSize: 24, fontWeight: 700 }}>Send us a Message</h2>
      <p>Fill out the form and we’ll get back to you.</p>
      <form onSubmit={handleSubmit(submit)}>
        {(
          [
            ["name", "Full Name"],
            ["email", "Email Address"],
          ] as const
        ).map(([k, n]) => (
          <div className="field" key={k}>
            <label>
              {n}
              <input
                {...register(k)}
                type={k === "email" ? "email" : "text"}
                required
              />
            </label>
            {errors[k] && <small>{errors[k]?.message}</small>}
          </div>
        ))}
        <div className="field">
          <label>
            Subject
            <select {...register("subject")}>
              <option>General inquiry</option>
              <option>Orders and delivery</option>
              <option>Returns and refunds</option>
              <option>Product question</option>
            </select>
          </label>
        </div>
        <div className="field">
          <label>
            Message
            <textarea {...register("message")} required minLength={10} />
          </label>
          {errors.message && <small>{errors.message.message}</small>}
        </div>
        <button className="primary">
          <Send size={17} /> Send Message
        </button>
        {opened && <p role="status">Your message has been received.</p>}
      </form>
    </div>
  );
}
export function AuthForm({
  mode,
}: {
  mode: "signin" | "signup" | "forgot-password";
}) {
  const [notice, setNotice] = useState(false),
    [show, setShow] = useState(false);
  const signup = mode === "signup",
    forgot = mode === "forgot-password";
  return (
    <div className="container auth-grid">
      <div className="panel auth-intro">
        <Image
          src="/cart-illustration.svg"
          alt="Shopping cart filled with fresh vegetables and fruit"
          width={420}
          height={298}
          style={{ width: "100%", height: "auto", margin: "auto" }}
        />
        <h2>
          {signup ? (
            <>
              Welcome to <em>FreshCart</em>
            </>
          ) : (
            "FreshCart – Your One-Stop Shop for Fresh Products"
          )}
        </h2>
        <p>
          Join thousands of happy customers who trust FreshCart for their daily
          shopping needs.
        </p>
        <div
          className="benefit-grid"
          style={{ gridTemplateColumns: "repeat(3,1fr)", marginTop: 20 }}
        >
          {[
            [Truck, "Free Delivery"],
            [ShieldCheck, "Secure Payment"],
            [Headset, "24/7 Support"],
          ].map(([I, n]) => {
            const Icon = I as typeof Truck;
            return (
              <div key={String(n)}>
                <Icon style={{ margin: "auto", color: "#16a34a" }} />
                <small>{String(n)}</small>
              </div>
            );
          })}
        </div>
      </div>
      <div className="panel">
        <h1 className="page-title">
          {signup
            ? "Create Your Account"
            : forgot
              ? "Reset Password"
              : "Welcome Back!"}
        </h1>
        <p>
          {signup
            ? "Start your fresh journey with us today"
            : forgot
              ? "Enter your email to request a reset code"
              : "Sign in to continue your fresh shopping experience"}
        </p>
        {!forgot && (
          <>
            <div className="button-row">
              <button className="outline" onClick={() => setNotice(true)}>
                Google
              </button>
              <button className="outline" onClick={() => setNotice(true)}>
                Facebook
              </button>
            </div>
            <p style={{ textAlign: "center", color: "#64748b", fontSize: 12 }}>
              OR CONTINUE WITH EMAIL
            </p>
          </>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setNotice(true);
          }}
        >
          {signup && (
            <div className="field">
              <label>
                Name*
                <input required placeholder="Your name" />
              </label>
            </div>
          )}
          <div className="field">
            <label>
              Email Address
              <input type="email" required placeholder="you@example.com" />
            </label>
          </div>
          {!forgot && (
            <>
              <div className="field">
                <label>
                  Password
                  <input
                    type={show ? "text" : "password"}
                    required
                    minLength={signup ? 8 : 1}
                  />
                </label>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setShow(!show)}
                >
                  {show ? "Hide" : "Show"} password
                </button>
              </div>
              {signup && (
                <>
                  <div className="field">
                    <label>
                      Confirm Password
                      <input type="password" required minLength={8} />
                    </label>
                  </div>
                  <div className="field">
                    <label>
                      Phone Number
                      <input
                        type="tel"
                        required
                        placeholder="+1 234 567 8900"
                      />
                    </label>
                  </div>
                  <label>
                    <input type="checkbox" required /> I agree to the{" "}
                    <Link href="/terms-of-service">Terms of Service</Link> and{" "}
                    <Link href="/privacy-policy">Privacy Policy</Link>
                  </label>
                </>
              )}
              {!signup && (
                <div className="toolbar">
                  <label>
                    <input type="checkbox" /> Keep me signed in
                  </label>
                  <Link className="text-link" href="/forgot-password">
                    Forgot Password?
                  </Link>
                </div>
              )}
            </>
          )}
          <button className="primary" style={{ width: "100%", marginTop: 14 }}>
            {signup
              ? "Create My Account"
              : forgot
                ? "Request Reset Code"
                : "Sign In"}
          </button>
          {notice && (
            <p role="status">Account services are currently unavailable.</p>
          )}
        </form>
        <p>
          {signup ? "Already have an account?" : "New to FreshCart?"}{" "}
          <Link className="text-link" href={signup ? "/signin" : "/signup"}>
            {signup ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </div>
    </div>
  );
}
