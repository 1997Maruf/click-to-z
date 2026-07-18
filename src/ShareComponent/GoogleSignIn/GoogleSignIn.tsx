import React, { useContext } from "react";
import { AuthContext } from "../../Providers/AuthProvider";
import { toast } from "react-toastify";
import useAxiosPublic from "../../hooks/useAxiosPublic";

interface GoogleSignInProps {
  onSuccess?: (user: any) => void;
}

export const GoogleSignIn: React.FC<GoogleSignInProps> = ({ onSuccess }) => {
  const { signInWithGoogle } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;
      
      // Construct user info and sync with MongoDB
      const userInfo = {
        name: user.displayName || user.email?.split("@")[0] || "Google User",
        email: user.email,
        phone: user.phoneNumber || "Not provided",
        image: user.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&q=80",
        role: "user"
      };

      try {
        await axiosPublic.post("/users", userInfo);
        console.log("Google user successfully synced to MongoDB");
      } catch (mongoErr) {
        console.error("Failed to sync Google user to MongoDB:", mongoErr);
      }

      toast.success(`Welcome, ${user.displayName || "User"}!`, {
        position: "top-right",
        autoClose: 1500,
        theme: "colored"
      });

      if (onSuccess) {
        onSuccess(user);
      }
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      toast.error(error.message || "Google Sign-In failed.", {
        position: "top-right",
        autoClose: 2500,
        theme: "colored"
      });
    }
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 border border-gray-300 rounded-xl shadow-sm transition duration-150 cursor-pointer text-xs uppercase tracking-wider"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.48 15.02 1 12 1 7.35 1 3.39 3.65 1.48 7.52l3.83 2.97C6.24 7.66 8.89 5.04 12 5.04z"
          />
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.73 2.89c2.18-2.01 3.7-4.97 3.7-8.62z"
          />
          <path
            fill="#FBBC05"
            d="M5.31 10.49c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29L1.48 4.94C.54 6.81 0 8.9 0 11.1c0 2.2.54 4.29 1.48 6.16l3.83-2.97c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29z"
          />
          <path
            fill="#34A853"
            d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.73-2.89c-1.1.74-2.51 1.18-4.23 1.18-3.11 0-5.76-2.62-6.69-5.45l-3.83 2.97C3.39 20.35 7.35 23 12 23z"
          />
        </svg>
        <span>Sign in with Google</span>
      </button>
    </div>
  );
};

export default GoogleSignIn;
