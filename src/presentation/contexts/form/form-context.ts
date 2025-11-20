import React, { createContext } from 'react'

export type StatusProps = {
  state: {
    isLoading: boolean
    email: string
    password: string
    emailError: string | null
    passwordError: string | null
    mainError: string
  },
  setState: React.Dispatch<React.SetStateAction<StatusProps['state']>>
}

export default createContext<StatusProps>({
  setState: () => {},
  state: { 
    isLoading: false,
    email: '',
    password: '',
    emailError: '',
    passwordError: '',
    mainError: ''    
  }
})