import { useState } from "react";
import { LuUserCheck, LuLock, LuEye, LuEyeOff, LuLogIn } from "react-icons/lu";
import { router } from "@inertiajs/react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message,setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
        const response = await axios.post("/login",{
            email: form.email,
            password: form.password
        });
        if(response.data.status == 404 || response.data.status == 401){
            setMessage(response.data.message);
            console.log("message",message);
        }
        else{
            localStorage.setItem("user",JSON.stringify(response.data.data.user));
            localStorage.setItem("sessionId",response.data.data.sessionId);
            console.log("user",response.data.data.user);
            router.visit("/dashboard");
        }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#0d4aa2_0%,#066a9c_55%,#05898f_100%)] px-4 font-quicksand">

      <div className="relative w-full max-w-[552px]">
        <div className="mb-9 text-center">
          <LuUserCheck className="mx-auto mb-5 h-16 w-16 animate-icon-float text-yellow-300 drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)]" />
          <h1 className="text-[2.5rem] font-bold leading-tight text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
            Welcome Back
          </h1>
          <p className="mt-1 text-sm font-medium text-white/90">
            Please sign in to your account to continue.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-[1.75rem] border border-white/20 bg-[#0f5f8f]/40 p-9 shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-md"
        >
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-[13px] font-bold text-yellow-300"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="h-14 w-full rounded-2xl border border-white/25 bg-[#2f86ad]/50 px-4 text-[15px] font-medium text-white caret-white placeholder-white/50 outline-none transition focus:border-yellow-300/70 focus:ring-2 focus:ring-yellow-300/30 autofill:shadow-[inset_0_0_0_1000px_#2b7ca4] autofill:[-webkit-text-fill-color:#fff]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-[13px] font-bold text-yellow-300"
            >
              Password
            </label>
            <div className="relative">
              <LuLock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
                className="h-14 w-full rounded-2xl border border-white/25 bg-[#2f86ad]/50 pl-12 pr-12 text-[15px] font-medium text-white caret-white placeholder-white/50 outline-none transition focus:border-yellow-300/70 focus:ring-2 focus:ring-yellow-300/30 autofill:shadow-[inset_0_0_0_1000px_#2b7ca4] autofill:[-webkit-text-fill-color:#fff]"
              />
              <span className="text-red-500 mt-3">{message}</span>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 transition hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <LuEyeOff className="h-5 w-5" />
                ) : (
                  <LuEye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/20 px-3 py-2 text-sm text-red-100">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex h-[53px] w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-bold text-blue-900 shadow-lg transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <LuLogIn className="h-4 w-4" />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
