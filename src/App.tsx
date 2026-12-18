import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import Login from './Pages/Auth/Login/Login';
import Register from './Pages/Auth/Register/Register';
import Neswfeed from './Pages/Newsfedd/Neswfeed';
import Profile from './Pages/Profile/Profile';
import Notifications from './Pages/Notifications/Notifications';
import Notfound from './Pages/Notfound/Notfound';
import MainLayout from './Layout/MainLayout';
import AuthLayout from './Layout/AuthLayout';
import AppProtectedRoutes from './protected -routes/AppProtectedRoutes';
import  AuthProtectedRoutes from './protected -routes/AuthProtectedRoutes';
import PostDetails from './components/PostDetails';
import ChangePassword from './components/ChangePassword';
function App() {
  const router=createBrowserRouter([
    {path:"/auth",element:<AuthProtectedRoutes><AuthLayout/></AuthProtectedRoutes>,children:[
    {path:"login",element:<Login/>},
    {path:"register",element:<Register/>},
    ]},
    {path:"",element:<AppProtectedRoutes><MainLayout/></AppProtectedRoutes>,children:[

    {index:true,element:<Navigate to={"/home"}/>},
    {path:"/home",element:<Neswfeed/>},
    {path:"/profile",element:<Profile/>},
    {path:"/Notifications",element:<Notifications/>},
    {path:"/changepassword",element:<ChangePassword/>},
    {path:"/post-details/:postId",element:<PostDetails/>},
    {path:"*",element:<Notfound/>}
    ]}

  ])

  return (
    <>
    <div className="font-main">
      <RouterProvider router={router}/>
    </div>
    </>
  )
}

export default App
