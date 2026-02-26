import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/store/slices/authSlice";
import { API_ENDPOINTS, COMMON_HEADERS } from "@/config/api";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        const response = await fetch(API_ENDPOINTS.LOGIN_CUSTOMER, {
          method: "POST",
          headers: COMMON_HEADERS,
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          const role = data.role || data.role_name || 'customer';
          
          dispatch(loginSuccess({
            user: data,
            token: data.token,
            role: role
          }));

          navigate('/');
        } else {
          setErrors({ form: data.message || "Invalid email or password" });
        }
      } catch (error) {
        console.error("Login error:", error);
        setErrors({ form: "An error occurred. Please try again." });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-gray-50/50">
      {/* Decorative Blobs */}
      <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-[#64CCC5]/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-[#04364A]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-xl relative z-10">
        <div className="bg-white shadow-2xl rounded-[3rem] p-10 sm:p-14 border border-white/20">
          
          {/* Brand Logo */}
          <div className="flex flex-col items-center mb-10">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#04364A] shadow-xl shadow-[#04364A]/20 group-hover:scale-110 transition-transform duration-500">
                    <span className="text-[#64CCC5] font-black text-2xl">P</span>
                </div>
            </Link>
            
            <div className="text-center">
                <h1 className="text-4xl font-black text-[#04364A] mb-3 tracking-tight">
                Welcome
                </h1>
            </div>
          </div>

          {/* Error Message */}
          {errors.form && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold animate-in fade-in slide-in-from-top-2">
              {errors.form}
            </div>
          )}

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-2 text-sm font-bold text-[#04364A]  tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: "" });
                  if (errors.form) setErrors({ ...errors, form: "" });
                }}
                autoComplete="email"
                className={`w-full px-4 py-3 border-2 ${
                  errors.email ? 'border-red-500' : 'border-gray-200'
                } rounded-xl focus:ring-2 focus:ring-[#176B87]/10 focus:border-[#176B87] outline-none transition-all bg-white/50 placeholder:text-[#176B87]/40`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500 font-medium">{errors.email}</p>
              )}
            </div>

            <div className="relative">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-[#04364A]  tracking-wide">
                  Password
                </label>
                <Link to="/forgot-password" size="sm" className="text-xs font-bold text-[#176B87] hover:text-[#64CCC5] transition-colors">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    if (errors.password) setErrors({ ...errors, password: "" });
                    if (errors.form) setErrors({ ...errors, form: "" });
                  }}
                  autoComplete="current-password"
                  className={`w-full px-4 py-3 border-2 ${
                    errors.password ? 'border-red-500' : 'border-gray-200'
                  } rounded-xl focus:ring-2 focus:ring-[#176B87]/10 focus:border-[#176B87] outline-none transition-all bg-white/50 placeholder:text-[#176B87]/40 pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#176B87] hover:text-[#64CCC5] transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500 font-medium">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-[#04364A] text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-[#176B87] hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading && <Loader2 className="animate-spin" size={18} />}
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="flex-1 border-t-2 border-[#64CCC5]/20"></div>
            <span className="px-4 text-sm font-bold text-[#176B87] ">or</span>
            <div className="flex-1 border-t-2 border-[#64CCC5]/20"></div>
          </div>

          {/* Links */}
          <div className="space-y-4 text-center">
            <p className="text-sm font-medium text-[#04364A]">
              Don't have an account?{" "}
              <Link 
                to="/signup" 
                className="text-[#176B87] font-bold hover:text-[#64CCC5] transition-colors underline decoration-2 underline-offset-2"
              >
                Register Now
              </Link>
            </p>

            <p className="text-sm font-medium text-[#04364A]">
              Are you a Provider?{" "}
              <Link 
                to="/provider/login" 
                className="text-[#176B87] font-bold hover:text-[#64CCC5] transition-colors underline decoration-2 underline-offset-2"
              >
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
