import { Link, useNavigate,useNavigation } from "react-router-dom"
import { useEffect, useState } from "react"
import { SignUpApi } from "@/api/auth";

export default function Signup() {

  const route = useNavigate();

  const [formData, setFormData] = useState({
     name : "",
     email : "",
     password : ""
  });

  const [error, setError] = useState(null);
  const [isloading, setLoading] = useState(null);

  function handleChange(e) {
     const {name , value} = e.target;
     setFormData(prev => ({
        ...prev,
        [name]: value
     }))
  };

  async function handleSubmit(e) {
     e.preventDefault();
     setError(null)

     try{
        await SignUpApi(formData)

        setFormData({ name: "", email: "", password: ""});

        route('/login')
     }catch (err){
        const message = err.response?.data?.message || "Something went Wrong";
        setError(message)
     } finally{
        setLoading(false)
     }
  }


  return (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-[20px] border border-[#76a973]/40 bg-[#fcfbe8] text-[#2f4f2f]">
      <div className="flex flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-center bg-[#76a973]/12 p-8 sm:p-10 lg:p-12">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#76a973]">Create account</p>
          <h1 className="text-3xl font-semibold leading-tight">
            Start your handwritten notes journey
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#4a5f4a]">
            Gather your ideas in a simple warm space that feels personal and clear.
          </p>

          <div className="mt-6 rounded-[14px] border border-[#76a973]/35 bg-[#fcfbe8] p-4 text-sm text-[#4a5f4a]">
            <p className="font-medium">“A little order, a little heart.”</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center p-8 sm:p-10 lg:p-12">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium text-[#4a5f4a]" htmlFor="signup-email">
                Name
              </label>
              <input
                id="signup-email"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter Your Name"
                className="w-full rounded-[12px] border border-[#76a973]/40 bg-[#fcfbe8] px-4 py-3 text-sm text-[#2f4f2f] outline-none transition focus:border-[#76a973] focus:ring-2 focus:ring-[#76a973]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#4a5f4a]" htmlFor="signup-email">
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-[12px] border border-[#76a973]/40 bg-[#fcfbe8] px-4 py-3 text-sm text-[#2f4f2f] outline-none transition focus:border-[#76a973] focus:ring-2 focus:ring-[#76a973]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#4a5f4a]" htmlFor="signup-password">
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className="w-full rounded-[12px] border border-[#76a973]/40 bg-[#fcfbe8] px-4 py-3 text-sm text-[#2f4f2f] outline-none transition focus:border-[#76a973] focus:ring-2 focus:ring-[#76a973]/20"
              />
            </div>

            {error && <h4 className="text-[14px] text-red-900">{error}</h4>}

            <button
              type="submit"
              className="w-full rounded-[12px] cursor-pointer border border-[#76a973]/60 bg-[#76a973] px-4 py-3 text-sm font-semibold text-[#fcfbe8] transition hover:opacity-90"
            >
              Create account
            </button>
          </form>
          <Link to="/login" className="mt-4 text-center text-sm text-[#4a5f4a]">
            I've already account
          </Link>
        </div>
      </div>
    </div>
  )
}
