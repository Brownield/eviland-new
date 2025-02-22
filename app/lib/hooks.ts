'use client'

import React, { PropsWithChildren, useEffect, useRef, useState } from 'react'
import { useUnit } from 'effector-react'
import { ConfirmModalProps, openConfirmModal } from '@/app/(common)/_modals/Confirm/model'
import { ApiError } from '@/app/lib/query'
import { Query } from '@farfetched/core'
import { createPortal } from 'react-dom'

export const useOnClickOutside = <T extends HTMLElement>(refs: React.RefObject<T>[], handler: (e: Event) => void, mouseEvent: string) => {
  useEffect(
    () => {
      const listener = (event: Event) => {

        let flag = true

        refs.map(ref => {
          if (!ref?.current || ref.current?.contains((event?.target as Node) || null)) {
            flag = false
          }
        })

        if (!flag) return

        handler(event)
      }
      document.addEventListener(mouseEvent, listener)
      return () => {
        document.removeEventListener(mouseEvent, listener)
      }
    },
    [ refs, handler, mouseEvent ]
  )
}

export const useClient = () => {

  const [ isClient, setIsClient ] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return isClient
}

export const useTimer = (initial: number, then?: (t: number) => boolean, that?: () => void) => {

  const [ timer, setTimer ] = useState<number>(initial)

  useEffect(() => {

    if (then?.(timer)) that?.()

    let interval = setTimeout(() => {
      setTimer(timer - 1)
    }, 1000)

    return () => clearTimeout(interval)
  }, [ timer ])

  return {
    timer: timer,
    reset: () => setTimer(initial)
  }
}

export const useCookie = (name: string) => {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop()?.split(';').shift()

  return undefined
}

export const useKeyDown = (keyCode: string, fn: () => void) => {
  useEffect(() => {
    document.addEventListener('keydown', e => {
      if (e.code === keyCode) fn()
      return true
    })
  }, [ fn ])
}

export const useDebounce = <T>(value: T, delay: number): [ T, boolean, () => void ] => {

  const [ debouncedValue, setDebouncedValue ] = useState({
    value: value,
    isWait: false,
    clear: () => undefined
  })

  useEffect(
    () => {
      setDebouncedValue({
        ...debouncedValue,
        isWait: true
      })
      const handler = setTimeout(() => {
        setDebouncedValue({
          ...debouncedValue,
          value: value,
          isWait: false
        })
      }, delay)

      debouncedValue.clear = () => {
        setDebouncedValue({
          ...debouncedValue,
          isWait: false
        })
        clearTimeout(handler)
      }
      return () => {
        setDebouncedValue({
          ...debouncedValue,
          isWait: false
        })
        clearTimeout(handler)
      }
    },
    [ value, delay ]
  )

  return [ debouncedValue.value, debouncedValue.isWait, debouncedValue.clear ]
}

export const useConfirmModal = ({
  acceptName,
  content,
  onDecline,
  onAccept,
  title
}: ConfirmModalProps) => {

  const open = useUnit(openConfirmModal)

  return (state?: any) => {
    open({
      onDecline: onDecline,
      onAccept: onAccept,
      content: content,
      acceptName: acceptName,
      state: state,
      title: title
    })
  }

}

export const useCursorPosition = () => {

  const [ x, setX ] = useState(0)
  const [ y, setY ] = useState(0)

  useEffect(
    () => {
      const update = (e: MouseEvent | TouchEvent) => {
        if ('pageX' in e) {
          setX(e?.pageX)
        }
        if ('pageY' in e) {
          setY(e?.pageY)
        }
      }

      window.addEventListener('mousemove', update)
      window.addEventListener('touchmove', update)
      return () => {
        window.removeEventListener('mousemove', update)
        window.removeEventListener('touchmove', update)
      }
    },
    [ setX, setY ]
  )

  return [ x, y ]
}

export const useQueryError = (err: Query<any, any, any, any>) => {

  const { error } = useUnit(err)

  let message: string | undefined
  let attachments: object | undefined
  let code: number | undefined
  let type: string | undefined
  let isError: boolean = false

  if (error && error instanceof ApiError) {
    message = error.message
    attachments = error.attachments
    code = error.code
    type = error.type
  }

  if (message) isError = true

  return {
    message: message,
    attachments: attachments,
    code: code,
    type: type,
    isError: isError
  }

}

type TQuery = Query<any, any, any, any>

export const useSuccesses = (...queries: TQuery[]) => {
  const [ changed, setChanged ] = useState(false)

  useEffect(() => {
    for (let i = 0; i < queries.length; i++) {
      if (queries[i].$data?.getState()?.type == 'success') {
        setChanged(true)
        queries[i].reset()
        break
      }
    }
  }, [ queries ])

  return changed
}

export const useSucceed = (query: TQuery) => {
  const { data } = useUnit(query)
  return data?.type === 'success'
}

export const useConditionalPortal = (condition: boolean, container: Element | DocumentFragment = document.body) => {
  return ({ children }: PropsWithChildren) => {
    return condition ? createPortal(children, container) : children
  }
}

export const useWebSocket = (url: string) => {
  const ref = useRef<WebSocket>(new WebSocket(url))

  return ref.current
}

export const useLoad = (query: Query<any, any, any, any>, payload: any = undefined) => {
  const { start } = useUnit(query)

  useEffect(() => {
    start(payload)
  }, [ start, payload ])
}