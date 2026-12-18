import { Alert, Button, FieldError, Input,  ListBox, Select, Spinner, TextField } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
// import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { registerSchema, type registerSchemaType } from "../../../schemas/auth.schema";
import { registerUser } from "../../../services/auth.services";
import { useState } from "react";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";


export default function Register() {
  const [successMsg,setSuccessMsg]=useState("")
  const [errorMsg,setErrorMsg]=useState("")
async function registerFn(formData:registerSchemaType){
  setSuccessMsg("")
  setErrorMsg("")
  try{
    const response=await registerUser(formData)
    if(response.data.success){
      setSuccessMsg(response.data.message)
      toast.success(response.data.message)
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
  // controlled components*********************
  // let [nameInput,setNameInput]=useState("")
  // let[emailInput,setEmailInput]=useState("")
  // let [passwordInput,setPasswordInput]=useState("")

  // uncontrolled components*********************
  // let nameInput=useRef<HTMLInputElement>(null)
  // let emailInput=useRef<HTMLInputElement>(null)
  // let passwordInput=useRef<HTMLInputElement>(null)
  const {register,handleSubmit,control,formState:{errors,isSubmitting}}=useForm({
    resolver:zodResolver(registerSchema),
    
    defaultValues:{
      
    name: "",
    username: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    password: "",
    rePassword: ""
}
  })
  
  
  // function submitData(data:any){
  //   // e.preventDefault();
  //   // let formDAta={
  //   //   name:nameInput.current?.value,
  //   //   email:emailInput.current?.value,
  //   //   password:passwordInput.current?.value
  //   // }
  //   console.log(data)
  // }
  return (
    <>
    <div className="bg-white p-4 rounded-lg shadow-md space-y-5">
      <div className="register-heading">
        <h2>Create New Account</h2>
        <p className="text-[13px] text-[#39414c] leading-[1.6]">
          It is quick and easy to get started.
        </p>
      </div>
      <form className="space-y-3" onSubmit={handleSubmit(registerFn)}>
        <TextField aria-label="Name" isInvalid={Boolean(errors.name)}>
          <Input
            className="p-3"
            
            fullWidth
            placeholder="FullName"
            {...register("name")}
          />
          <FieldError>{errors.name?.message}</FieldError>
        </TextField>

        <TextField aria-label="username" isInvalid={Boolean(errors.username)}>
          <Input
            className="p-3"
            
            fullWidth
            placeholder="Username(optional)"
            {...register("username")}
          />
          <FieldError>{errors.username?.message}</FieldError>
        </TextField>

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

        <Controller
          name="gender"
          control={control}
          render={({ field,fieldState }) => {
            return (
              <Select
                {...field}
                isInvalid={Boolean(fieldState.error)}
                fullWidth
                placeholder="Select Gender"
                aria-label="Select Gender"
              >
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="male" textValue="Male">
                      Male
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                    <ListBox.Item id="female" textValue="Female">
                      Female
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
                <FieldError>{fieldState.gender?.message}</FieldError>
              </Select>
            );
          }}
        />
        

        <TextField aria-label="date" isInvalid={Boolean(errors.dateOfBirth)}>
          <Input
            className="p-3"
            
            type="date"
            fullWidth
            {...register("dateOfBirth")}
          />
          <FieldError>{errors.dateOfBirth?.message}</FieldError>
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

        <TextField aria-label="confirm-password" isInvalid={Boolean(errors.rePassword)}>
          <Input
            className="p-3"
            
            type="password"
            fullWidth
            placeholder="Confirm Password"
            {...register("rePassword")}
          />
          <FieldError>{errors.rePassword?.message}</FieldError>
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
          {isSubmitting?<Spinner/>:"Create New Account"}
        </Button>
        
      </form>
    </div>
    </>
  )
}
