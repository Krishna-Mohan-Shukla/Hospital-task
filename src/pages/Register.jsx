import { motion } from "framer-motion";
import { Link } from "wouter";
import { Mail, Lock, User, Facebook } from "lucide-react";
import { Button } from "../components/common/Button";

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8"
      >
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-2">
          Create your account
        </h2>
        <p className="text-center text-muted-foreground mb-6">
          Join DocNow for smart healthcare
        </p>

        {/* Social Signup */}
        <div className="space-y-3 mb-6">
          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-3"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Continue with Google
          </Button>

          <Button
            variant="outline"
            className="w-full flex items-center justify-center gap-3 text-blue-600 border-blue-200 hover:bg-blue-50"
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

        {/* Register Form */}
        <form className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="email"
              placeholder="Email address"
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <Button className="w-full mt-2">
            Create Account
          </Button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/auth?mode=login">
            <span className="text-primary font-medium cursor-pointer">
              Login
            </span>
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
