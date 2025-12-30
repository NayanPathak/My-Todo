"use client"

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

export function QueryProvider({children}){
  const [queryclient] = useState(()=> new QueryClient())

  return(
    <QueryClientProvider client = {queryclient}>
    {children}
    <Toaster/>



    </QueryClientProvider>

  )
}