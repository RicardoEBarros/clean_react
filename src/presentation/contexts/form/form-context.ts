import React, { createContext } from 'react'

type StatusProps = {
  state: {
    isLoading: boolean
    email: string
    password: string
    emailError: string
    passwordError: string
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
    emailError: 'Campo obrigatório',
    passwordError: 'Campo obrigatório',
    mainError: ''    
  }
})