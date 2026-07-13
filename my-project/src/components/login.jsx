function Login() {
  return (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-[20px] border border-[#76a973]/40 bg-[#fcfbe8] text-[#2f4f2f]">
      <div className="flex flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-center bg-[#76a973]/12 p-8 sm:p-10 lg:p-12">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#76a973]">Welcome back</p>
          <h1 className="text-3xl font-semibold leading-tight">
            Log in to your cozy notes space
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#4a5f4a]">
            A calm little corner for your thoughts, reminders, and gentle plans.
          </p>

          <div className="mt-6 rounded-[14px] border border-[#76a973]/35 bg-[#fcfbe8] p-4 text-sm text-[#4a5f4a]">
            <p className="font-medium">“Small notes, soft peace.”</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center p-8 sm:p-10 lg:p-12">
          <form className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#4a5f4a]" htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-[12px] border border-[#76a973]/40 bg-[#fcfbe8] px-4 py-3 text-sm text-[#2f4f2f] outline-none transition focus:border-[#76a973] focus:ring-2 focus:ring-[#76a973]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#4a5f4a]" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                className="w-full rounded-[12px] border border-[#76a973]/40 bg-[#fcfbe8] px-4 py-3 text-sm text-[#2f4f2f] outline-none transition focus:border-[#76a973] focus:ring-2 focus:ring-[#76a973]/20"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-[12px] border border-[#76a973]/60 bg-[#76a973] px-4 py-3 text-sm font-semibold text-[#fcfbe8] transition hover:opacity-90"
            >
              Log in
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-[#4a5f4a]">
            New here? Create a fresh account.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
