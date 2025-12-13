"use client"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'

const QueryProvider = ({children}) => {
    const query = new QueryClient({
      defaultOptions:{
        queries:{
          refetchOnWindowFocus:false,
        }
      }
    })
  return <QueryClientProvider client={query}>
  {children}
  </QueryClientProvider>
}

export default QueryProvider
