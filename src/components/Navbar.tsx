import { Button, Dropdown, Label, Separator, Tabs } from "@heroui/react"
import logoImg from "../assets/1768827180288.jfif"
import { Home, Menu, MessageCircle, User } from "lucide-react"
import { useNavigate } from "react-router"
import { useContext } from "react"
import { authContext } from "../context/AuthContext"
import { userContext } from "../context/UserProfileContext"
export default function Navbar() {
  const {setToken}=useContext(authContext)
  const {userData}=useContext(userContext)
  const navigate=useNavigate()
  function logoutUser(){
    localStorage.removeItem("userToken")
    setToken(null)
  }
  return (
    <>
    <nav className="bg-white sticky top-0 left-0 right-0 z-999 ">
      <div className="container flex justify-between items-center py-2  mx-auto w-11/12  ">
        <div className="nav-logo">
            <img src={logoImg} className="w-15 h-15"  alt="sidpec logo" />
        </div>
        <div className="nav-links">
          <Tabs className="w-full max-w-md">
            <Tabs.ListContainer>
              <Tabs.List aria-label="Options">
                <Tabs.Tab id="overview" className="gap-1 focus:text-blue-800" onClick={()=>{navigate("/home")}}>
                  <Home/> Feed
                  <Tabs.Indicator />
                </Tabs.Tab>
                <Tabs.Tab id="analytics" className="gap-1 focus:text-blue-800" onClick={()=>{navigate("/profile")}}>
                  <User/> Profile
                  <Tabs.Indicator />
                </Tabs.Tab>
                <Tabs.Tab id="reports" className="gap-1 focus:text-blue-800" onClick={()=>{navigate("/Notifications")}}>
                  <MessageCircle/>  Notifications
                  <Tabs.Indicator />
                </Tabs.Tab>
              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>
        </div>
        <div className="nav-actions">
              <Dropdown>
                {!userData? <>
                    <div
                    aria-hidden="true"
                    className="inline-flex h-10 items-center gap-2.5 rounded-full border border-slate-200/70 bg-slate-100 py-1 pl-1.5 pr-3 animate-pulse"
                  >
                    {/* Avatar placeholder */}
                    <div className="size-4 shrink-0 rounded-full bg-slate-200" />

                    {/* Name placeholder */}
                      <div className="h-3.5 w-10 rounded-md bg-slate-200" />

                    {/* Menu icon placeholder */}
                      <div className="size-2 shrink-0 rounded-sm bg-slate-200" />
                    </div>
                      </>:<>
                          <Button
                            aria-label="Menu"
                            variant="secondary"
                            className="inline-flex h-10 items-center gap-2.5 rounded-full py-1 pl-1.5 pr-3 text-sm font-semibold text-slate-800"
                          >
                            <img
                              src={userData?.photo}
                              alt={userData?.name ?? "User avatar"}
                              className="size-8 shrink-0 rounded-full bg-slate-200 object-cover object-top ring-1 ring-slate-200/80"
                            />
                            <span className="max-w-32 truncate">{userData?.name.split(" ").splice(0,1)}</span>
                            <Menu className="size-4 shrink-0 text-slate-500" strokeWidth={2} />
                          </Button>
                          </>}
      
                  <Dropdown.Popover>
                    <Dropdown.Menu>
                      <Dropdown.Item id="new-file" onClick={()=>{navigate("/profile")}}>
                        <Label>Profile</Label>
                      </Dropdown.Item>
                      <Dropdown.Item id="copy-link" onClick={()=>{navigate("/changePassword")}}>
                        <Label>ChangePassword</Label>
                      </Dropdown.Item>
                      <Separator/>
                      <Dropdown.Item variant="danger" id="edit-file"  onClick={()=>{logoutUser()}}>
                        <Label >Log Out</Label>
                      </Dropdown.Item>
                      
                    </Dropdown.Menu>
                  </Dropdown.Popover>
              </Dropdown>
        </div>
      </div>
    </nav>
    </>
  )
}
