"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { registerSchema, registerSchemaType } from '@/schema/register.schema';
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios';
import { toast } from "sonner"
import { useRouter } from 'next/navigation';



export default function Registerpage() {

  const router = useRouter()

  const form = useForm<registerSchemaType>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: '',
    },
    resolver: zodResolver(registerSchema)

  })

  async function handleRegister(values : registerSchemaType){
    try{
      const res = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`, values)
      if(res.data.message==="success"){
        toast.success("You have registered successfully",{position:"top-center",duration:3000})
        router.push("/login")
      }
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      console.log(error.response?.data?.message);
      toast.error(error.response?.data?.message, {
        position: "top-center",
        duration: 3000,
      });
    }
  }

  return <>
    
    <div className='w-1/2 mx-auto mt-20 text-center'>
      <h1 className='text-3xl font-bold mb-5'>Register Now</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>

          <FormField
            control={form.control}
            name="name"
            render={({field}) => (
              <FormItem>
                <FormLabel className='font-bold'>Name</FormLabel>
                <FormControl>
                  <Input suppressHydrationWarning {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({field}) => (
              <FormItem className='my-4'>
                <FormLabel className='font-bold'>Email</FormLabel>
                <FormControl>
                  <Input suppressHydrationWarning type='email' {...field}/>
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
                  <Input suppressHydrationWarning type='password' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rePassword"
            render={({field}) => (
              <FormItem className='my-4'>
                <FormLabel className='font-bold'>Re-Password</FormLabel>
                <FormControl>
                  <Input suppressHydrationWarning type='password' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({field}) => (
              <FormItem>
                <FormLabel className='font-bold'>Phone</FormLabel>
                <FormControl>
                  <Input suppressHydrationWarning type='tel' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

            <Button suppressHydrationWarning className='mt-4 cursor-pointer w-full'>Register</Button>

        </form>
      </Form>
    </div>

  </>
}
