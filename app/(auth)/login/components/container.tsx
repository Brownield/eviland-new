'use client'

import { loginQuery } from '@/app/(auth)/login/model'
import { useUnit } from 'effector-react/compat'
import { FormEvent, useEffect, useState } from 'react'
import { TOTPLogin } from './2fa'
import { Form } from './form'
import { MainLogin } from './main'
import { Suspended } from './Suspended'

export const Container = () => {

  const [ login, setLogin ] = useState('')
  const [ password, setPassword ] = useState('')
  const [ code2fa, setCode2fa ] = useState('')

  const [ nextStep, setNextStep ] = useState(false)

  const { data, start: accountLogin } = useUnit(loginQuery)

  useEffect(() => {
    if (data?.type === 'need2fa') setNextStep(true)
  }, [ data?.type ])

  const onSubmit = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault()

    accountLogin({
      login: login,
      password: password,
      code2fa: code2fa
    })
  }

  useEffect(() => {
    if (code2fa.length === 6) onSubmit()
  }, [ code2fa ])

  const reset = () => {
    setPassword('')
    setNextStep(false)
    loginQuery.reset()
  }

  if (data?.type === 'success' && data?.session?.type === 'suspended') return <Suspended
    reset={reset} session={data?.session}
  />

  return (
    <Form onSubmit={onSubmit}>

      {nextStep ? (
        <TOTPLogin
          code2fa={code2fa}
          setCode2fa={setCode2fa}
          setNextStep={setNextStep}
        />
      ) : (
        <MainLogin
          login={login}
          password={password}
          setLogin={setLogin}
          setPassword={setPassword}
        />
      )}
    </Form>
  )
}
