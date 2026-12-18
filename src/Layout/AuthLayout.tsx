import { NavLink, Outlet } from "react-router";
import Authui from "../components/Authui";


export default function AuthLayout() {
  return (
   <>
    <main className="min-h-screen bg-[#F1F3F9] flex items-center justify-center px-6 py-12  "
    >
      <div className="lg:w-9/10">
        <div className="row gap-5 items-center">
          <div className="col-span-7">
            <Authui/>
          </div>
          <div className="col-span-5">
            <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl bg-white p-1.5 shadow-md">
              <NavLink
                  to="/auth/login"
                  className={({ isActive }) =>
                    `rounded-lg py-2.5 text-center text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#052682] text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  Log In
              </NavLink>

              <NavLink
                  to="/auth/register"
                  className={({ isActive }) =>
                    `rounded-lg py-2.5 text-center text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#052682] text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  Register
              </NavLink>
            </div>
            <Outlet/>
          </div>
        </div>
      </div>
    </main>
    </>
  )
}
