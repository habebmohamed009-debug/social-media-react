import { Alert, Button, FieldError, Input, Spinner, TextField } from "@heroui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { isAxiosError } from "axios"
import { useContext, useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { loginUser } from "../../../services/auth.services"
import { loginSchema, type loginSchemaType } from "../../../schemas/auth.schema"
import { Link, useNavigate } from "react-router"
import { authContext } from "../../../context/AuthContext"

export default function Login() {
  const navigate=useNavigate()
  const {setToken} = useContext(authContext)
  const [successMsg,setSuccessMsg]=useState("")
  const [errorMsg,setErrorMsg]=useState("")
async function registerFn(formData:loginSchemaType){
  setSuccessMsg("")
  setErrorMsg("")
  try{
    const response=await loginUser(formData)
    if(response.data.success){
      setSuccessMsg(response.data.message)
      toast.success(response.data.message)
      setTimeout(()=>{
        
        navigate("/home")
      },1500)
      localStorage.setItem("userToken",response.data.data.token)
      setToken(response.data.data.token)
    }
    
    console.log(response);
    
  }catch(error:any){
    if(isAxiosError(error)){
      console.log(error.response);
      setErrorMsg(error.response?.data.message)
      toast.error(error.response?.data.message)
    }
    
    

  }
}

  const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm({
    resolver:zodResolver(loginSchema),
    
    defaultValues:{
      
    email: "",
    password: ""
}
  })
  

  return (
    <>
    <div className="bg-white p-4 rounded-lg shadow-md space-y-5">
      <div className="register-heading">
        <h2 className="font-bold text-2xl">Log In</h2>
        <p className="text-[13px] text-gray-500 leading-[1.6]">
          It is quick and easy to get started.
        </p>
      </div>
      <form className="space-y-3" onSubmit={handleSubmit(registerFn)}>
        <TextField aria-label="Email"  isInvalid={Boolean(errors.email)}>
          <Input
            className="p-3"
            
            type="email"
            fullWidth
            placeholder="Email address"
            {...register("email")}
          />
          <FieldError>{errors.email?.message}</FieldError>
        </TextField>
        <TextField aria-label="password" isInvalid={Boolean(errors.password)}>
          <Input
            className="p-3"
            
            type="password"
            fullWidth
            placeholder="Password"
            {...register("password")}
          />
          <FieldError>{errors.password?.message}</FieldError>
        </TextField>

        
          {successMsg&&<Alert className="bg-green-200" status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{successMsg}</Alert.Title>
        </Alert.Content>
        </Alert>}
        {errorMsg&&<Alert className="bg-red-200" status="danger">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>{errorMsg}</Alert.Title>
        </Alert.Content>
        </Alert>}
        <Button type="submit" fullWidth className="bg-[#052682] text-white">
          {isSubmitting?<Spinner/>:"Log In"}
        </Button>
        <p className="text-center">Don't have an account? <Link to={"/auth/register"} className="text-blue-800 ms-2 underline">Register Now!</Link></p>
      </form>
    </div>
    </>
  )
}
