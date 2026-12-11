import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import loginSchema from "./schemas/login-schemas";
import { useNavigate } from "react-router";
import http from "../../utils/http";

const Login = () => {
    const navigate = useNavigate()

    const [isSubmit, setIsSubmit] = useState(false)
    const {
      register,
      handleSubmit,
      formState: {errors},
    } = useForm({
      resolver: zodResolver(loginSchema)
    })
  
    const onSubmit = async (data) => {
      setIsSubmit(true)
      console.log(data)
      try{
      const response = await http.post("/login", {
        email: data.email,
        password: data.password
      })

      if(response.status === 200) {
        localStorage.setItem("paw2-auth", response.data?.data?.access_token)
        //paw2-user
        localStorage.setItem("paw2-user", JSON.stringify(response.data?.data?.user))
        navigate('/home')
      }

    } catch(error){
      console.error(error)

      const apiErrors = error.response?.data?.errors

      if(apiErrors){
        for(const field in apiErrors){
          setError(field, {
            message: apiErrors[field]
          })
        }

        return 
      }
    } finally{
      setIsSubmit(false)
    }
    
  }
  
    return (
      <div className="flex w-full items-center justify-center">
        <div className="card card-border card-md bg-blue-300 min-w-md">
          <div className="card-body">
            <h2 className="card-title">Selamat Datang</h2>
            <p>Silahkan lengkapi form di bawah ini</p>
  
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
              <label className="floating-label flex flex-col">
                <span>Your Email</span>
                <input
                  type="email"
                  placeholder="Masukkan Email Anda"
                  className="input input-md"
                  {...register('email')}
                />
                {
                  errors.email && (<p className="text-error">
                    {errors.email.message}
                  </p>)
                }
              </label>
              <label className="floating-label flex flex-col">
                <span>Password</span>
                <input
                  type="password"
                  placeholder="Masukkan Password Anda"
                  className="input input-md"
                  {...register('password')}
                />
                {
                  errors.password && (<p className="text-error">
                    {errors.password.message}
                  </p>)
                }
              </label>
  
              <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmit}
              >
              { 
                isSubmit ?
                <span className="loading loading-ball loading-xs"></span>
                : "Buat Akun"
              }
              </button>
              <button type="reset" className="btn btn-outline">
                Reset
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  };

export default Login