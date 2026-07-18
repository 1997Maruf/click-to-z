import React, { useContext, useState } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import useAxiosPublic from "../hooks/useAxiosPublic";
import GoogleSignIn from "../ShareComponent/GoogleSignIn/GoogleSignIn";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Leaf } from "lucide-react";

interface RegisterPageProps {
  onRegisterSuccess?: (username: string, email: string) => void;
  onNavigate: (page: string) => void;
}

const RegisterPage = ({ onRegisterSuccess, onNavigate }: RegisterPageProps) => {
  const axiosPublic = useAxiosPublic();
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement;
    const imageInput = form.elements.namedItem("image") as HTMLInputElement;
    const passwordInput = form.elements.namedItem("password") as HTMLInputElement;

    const name = nameInput.value;
    const email = emailInput.value;
    const phone = phoneInput.value;
    const image = imageInput.files ? imageInput.files[0] : null;
    const password = passwordInput.value;
    const role = "user";

    setLoading(true);

    // 1. Image upload with ImgBB (graceful fallback if key is not configured)
    let imageUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&q=80";
    
    if (image) {
      const apiKey = (import.meta as any).env.VITE_API_KEY;
      if (apiKey) {
        const formData = new FormData();
        formData.append("image", image);
        try {
          const { data } = await axios.post(
            `https://api.imgbb.com/1/upload?key=${apiKey}`,
            formData
          );
          if (data && data.data && data.data.display_url) {
            imageUrl = data.data.display_url;
          }
        } catch (error) {
          console.warn("ImgBB image upload failed. Using beautiful default user avatar fallback.", error);
        }
      } else {
        console.log("VITE_API_KEY not found. Using high-quality placeholder image.");
      }
    }

    try {
      // 2. Firebase Authentication user registration
      const result = await createUser(email, password);
      
      // Update the user's profile with display name and profile picture URL
      await updateUserProfile(name, imageUrl);

      const userInfo = {
        name,
        email,
        password,
        phone: phone,
        image: imageUrl,
        role: role,
      };

      // 3. Save user info to Express/MongoDB backend
      axiosPublic.post("/users", userInfo)
        .then((res) => {
          if (res.data.insertedId || res.data.success) {
            toast.success("✅ Registration Success!", {
              position: "top-right",
              autoClose: 1500,
              theme: "colored"
            });
          }
        })
        .catch((err) => {
          console.error("Backend database sync failed. User registered on Firebase Auth successfully.", err);
        });

      // Synchronize state with parent component if callback exists
      if (onRegisterSuccess) {
        onRegisterSuccess(name, email);
      }

      // Success notification
      toast.success("✅ Account created successfully! Please Sign In.", {
        position: "top-right",
        autoClose: 1500,
        theme: "colored"
      });

      // Navigate to login screen
      setTimeout(() => {
        setLoading(false);
        onNavigate("login");
      }, 1500);

    } catch (error: any) {
      console.error("Firebase Registration Error:", error);
      toast.error(error.message || "Registration failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored"
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row mt-12 bg-green-50/30">
      {/* Left Side: Branding and Welcome */}
      <div className="relative flex-1 w-full max-w-[1320px] mx-auto bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 flex flex-col items-center justify-center overflow-hidden py-12 lg:py-0 min-h-[300px] lg:min-h-screen">
        {/* Decorative background shapes */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-48 lg:w-72 h-48 lg:h-72 bg-green-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div
            className="absolute bottom-10 right-10 w-64 lg:w-96 h-64 lg:h-96 bg-green-400 rounded-full blur-3xl opacity-15 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div className="absolute top-1/2 right-1/3 w-40 lg:w-64 h-40 lg:h-64 bg-emerald-300 rounded-full blur-3xl opacity-10"></div>
        </div>

        <div className="relative z-10 text-center px-6 lg:px-8 max-w-md">
          {/* Logo */}
          <div className="mb-6 lg:mb-8">
            <div className="inline-flex items-center gap-3 bg-white px-5 py-3 rounded-full shadow-lg border border-green-50">
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-2.5 rounded-xl">
                <Leaf
                  className="w-5 h-5 text-white"
                  strokeWidth={3}
                />
              </div>
              <span className="text-xl lg:text-2xl font-black bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent tracking-wide">
                Ecobazar
              </span>
            </div>
          </div>

          <h2 className="text-2xl lg:text-4xl font-extrabold text-gray-800 mb-3 tracking-tight">
            Welcome to Ecobazar!
          </h2>

          <p className="text-gray-600 text-xs lg:text-sm mb-6 lg:mb-8 leading-relaxed">
            Fresh organic products, smart home electronics, and digital accessories delivered to your doorstep. Sign up to get customized discounts and track orders.
          </p>

          {/* Floating Organic Emojis Cards */}
          <div className="grid grid-cols-3 gap-4 mt-4 max-w-sm mx-auto">
            {["🥬", "🥕", "🍅"].map((emoji, idx) => (
              <div key={idx} className="group relative">
                <div
                  className="absolute inset-0 rounded-2xl blur-md opacity-40 group-hover:opacity-60 transition duration-300"
                  style={{
                    background:
                      idx === 0
                        ? "linear-gradient(to right,#34d399,#10b981)"
                        : idx === 1
                          ? "linear-gradient(to right,#fb923c,#f97316)"
                          : "linear-gradient(to right,#f87171,#ef4444)",
                  }}
                ></div>
                <div className="relative w-16 h-16 lg:w-24 lg:h-24 bg-white rounded-2xl shadow-md flex items-center justify-center text-2xl lg:text-4xl hover:scale-105 transition-transform duration-300 cursor-pointer border border-gray-100">
                  {emoji}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side: Registration Form */}
      <div className="flex-1 flex justify-center items-center bg-green-50/50 p-6 lg:p-12">
        <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-xl border border-green-100/50">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-center py-6 px-4">
            <h2 className="text-xl lg:text-2xl font-extrabold tracking-wide uppercase">Create Account</h2>
            <p className="text-xs opacity-90 mt-1">
              Join us & start your journey with premium access
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 lg:p-8 space-y-4">
            {/* Full Name */}
            <div className="form-control text-left">
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                placeholder="Douglas Adams"
                className="w-full px-4 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition bg-white text-gray-900 font-medium"
                required
              />
            </div>

            {/* Email */}
            <div className="form-control text-left">
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                placeholder="doug@example.com"
                className="w-full px-4 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition bg-white text-gray-900 font-medium"
                required
              />
            </div>

            {/* Phone Number */}
            <div className="form-control text-left">
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="e.g. 01712345678"
                className="w-full px-4 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition bg-white text-gray-900 font-medium"
                required
              />
            </div>

            {/* Profile Image upload */}
            <div className="form-control text-left">
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                Profile Image File
              </label>
              <input
                type="file"
                accept="image/*"
                name="image"
                className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition bg-white text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
            </div>

            {/* Password */}
            <div className="form-control text-left">
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1">
                Create Password *
              </label>
              <input
                type="password"
                name="password"
                placeholder="At least 6 characters"
                className="w-full px-4 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition bg-white text-gray-900 font-medium"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 rounded-full font-bold uppercase text-xs tracking-wider shadow transition duration-150 disabled:opacity-50 cursor-pointer"
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-[10px] font-bold uppercase tracking-wider">or</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            {/* Google Sign In Component */}
            <GoogleSignIn onSuccess={(user) => {
              if (onRegisterSuccess) {
                onRegisterSuccess(user.displayName || "Google User", user.email || "");
              }
              onNavigate("home");
            }} />
          </form>

          {/* Redirection link */}
          <p className="text-center text-xs py-6 text-gray-500 font-bold border-t border-gray-100">
            Already have an account?{" "}
            <button
              onClick={() => onNavigate("login")}
              className="font-extrabold text-green-600 hover:underline uppercase cursor-pointer"
            >
              Login
            </button>
          </p>
        </div>

        <ToastContainer aria-label="Notifications" />
      </div>
    </div>
  );
};

export default RegisterPage;
