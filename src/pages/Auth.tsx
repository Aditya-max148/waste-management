import { useState } from "react";
import { SignIn, SignUp } from "@clerk/clerk-react";
import { motion } from "framer-motion";

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        {isLogin ? (
          <SignIn
            redirectUrl="/dashboard"
            appearance={{
              elements: {
                card:
                  "bg-white/90 backdrop-blur-lg shadow-2xl border border-green-100 rounded-3xl",
                formButtonPrimary:
                  "bg-green-600 hover:bg-green-700 text-white",
              },
            }}
          />
        ) : (
          <SignUp
            redirectUrl="/dashboard"
            appearance={{
              elements: {
                card:
                  "bg-white/90 backdrop-blur-lg shadow-2xl border border-green-100 rounded-3xl",
                formButtonPrimary:
                  "bg-green-600 hover:bg-green-700 text-white",
              },
            }}
          />
        )}
      </motion.div>
    </div>
  );
};

export default Auth;
