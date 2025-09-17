"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from "sonner"
import { loginSchema, loginSchemaType } from '@/schema/login.schema';
import { signIn } from "next-auth/react"
import Link from 'next/link';



export default function Loginpage() {


  const form = useForm<loginSchemaType>({
    defaultValues: {
      email: '',
      password: ''
    },
    resolver: zodResolver(loginSchema)

  })

  async function handleLogin(values : loginSchemaType){

    const res = await signIn("credentials" ,{
      email : values.email ,
      password : values.password,
      redirect : false, 
      callbackUrl : "/"
    })
    if(res?.ok){
      toast.success("You have logedin successfully",{position:"top-center",duration:3000})
      window.location.href = "/"
    }else{
      toast.error(res?.error,{position:"top-center",duration:3000})
    }
  }


  return <>
    
    <div className='w-1/2 mx-auto mt-20 text-center'>
      <h1 className='text-3xl font-bold mb-5'>Login Now</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleLogin)}>

        
          <FormField
            control={form.control}
            name="email"
            render={({field}) => (
              <FormItem className='my-4'>
                <FormLabel className='font-bold'>Email</FormLabel>
                <FormControl>
                  <Input suppressHydrationWarning  type='email' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({field}) => (
              <FormItem>
                <FormLabel className='font-bold'>Password</FormLabel>
                <FormControl>
                  <Input suppressHydrationWarning  type='password' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          

          <div className='w-full my-4 flex flex-col lg:flex-row gap-3 items-center justify-between'>
            <Link href="/forgotPassword" className='text-xl hover:text-green-400'>forget your password ?</Link>

            <Button suppressHydrationWarning className='px-20 cursor-pointer'>Login</Button>
          </div>

        </form>
      </Form>
    </div>

  </>
}
