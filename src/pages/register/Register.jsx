import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import registerSchema from "./schemas/register-schemas";
import { useState } from "react";

const Register = () => {
  const [isSubmit, setIsSubmit] = useState(false)
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data) => {
    setIsSubmit(true)
    console.log(data)
    await new Promise(resolve => setTimeout(resolve, 5000))
    setIsSubmit(false)
  }

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md bg-blue-300 min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan lengkapi form di bawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
            <label className="floating-label flex flex-col">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Masukkan nama Anda"
                className="input input-md"
                {...register('name')}
              />
              {
                errors.name && (<p className="text-error">
                  {errors.name.message}
                </p>)
              }
            </label>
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
                  {errors.name.message}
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
                  {errors.name.message}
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

export default Register;
