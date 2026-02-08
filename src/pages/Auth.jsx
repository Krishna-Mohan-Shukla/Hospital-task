import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "../components/common/Button";
import { Mail, Lock, User, Facebook } from "lucide-react";

export default function AuthPage() {
  const [location] = useLocation();
  const isRegister =
    new URLSearchParams(location.split("?")[1]).get("mode") === "register";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isRegister ? "REGISTER" : "LOGIN", form);
    // 🔐 API CALL (JWT)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 px-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
      >
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          {isRegister ? "Create Account" : "Welcome Back"}
        </h2>
        <p className="text-center text-muted-foreground mb-6">
          {isRegister
            ? "Register to book tests & manage health"
            : "Login to continue to DocNow"}
        </p>

        {/* 🔗 SOCIAL LOGIN */}
        <div className="space-y-3 mb-6">
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-3"
            onClick={() => console.log("GOOGLE AUTH")}
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="h-5 w-5"
            />
            Continue with Google
          </Button>

          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-3 text-blue-600 border-blue-200 hover:bg-blue-50"
            onClick={() => console.log("FACEBOOK AUTH")}
          >
            <Facebook className="h-5 w-5" />
            Continue with Facebook
          </Button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t" />
          <span className="mx-3 text-sm text-muted-foreground">OR</span>
          <div className="flex-grow border-t" />
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                className="w-full pl-10 py-3 rounded-lg border focus:ring-2 focus:ring-primary outline-none"
                required
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              className="w-full pl-10 py-3 rounded-lg border focus:ring-2 focus:ring-primary outline-none"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full pl-10 py-3 rounded-lg border focus:ring-2 focus:ring-primary outline-none"
              required
            />
          </div>

          <Button type="submit" className="w-full py-6 text-lg">
            {isRegister ? "Create Account" : "Login"}
          </Button>
        </form>

        {/* SWITCH MODE */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          {isRegister ? "Already have an account?" : "New to DocNow?"}{" "}
          <Link
            href={`/auth?mode=${isRegister ? "login" : "register"}`}
            className="text-primary font-medium hover:underline"
          >
            {isRegister ? "Login" : "Create account"}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
