"use client"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import React from 'react'
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod'
import { useParams} from 'next/navigation';
import {checkoutSchemaType , checkoutSchema} from "@/schema/checkout.schema"
import CashCheckout from '@/checkoutActions/checkoutCash';


export default function CashCheckoutPage() {

  const {id} : {id : string} = useParams()

  const form = useForm<checkoutSchemaType>({
    defaultValues: {
      details: '',
      phone: '',
      city: '',
    },
    resolver: zodResolver(checkoutSchema)

  })

  const URL = process.env.NEXT_PUBLIC_URL!;

  async function handleCheckout(values : checkoutSchemaType){
    const res = await CashCheckout( id , values )
    if(res.status === "success") {
      window.location.href = URL + "/allorders"
    }
  }


  return <>
    
    <div className='w-1/2 mx-auto mt-20 text-center'>
      <h1 className='text-3xl font-bold mb-5'>Checkout Now</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleCheckout)}>

        
          <FormField
            control={form.control}
            name="details"
            render={({field}) => (
              <FormItem className='my-4'>
                <FormLabel className='font-bold'>Details</FormLabel>
                <FormControl>
                  <Input type='text' {...field}/>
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
                  <Input type='tel' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({field}) => (
              <FormItem>
                <FormLabel className='font-bold'>City</FormLabel>
                <FormControl>
                  <Input type='text' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          

          <Button className='mt-4 cursor-pointer w-full'>Pay Now</Button>

        </form>
      </Form>
    </div>
  </>
}
