'use server'

import { API_URL } from '@/app/lib/config'

type Method = 'get' | 'put' | 'post' | 'delete'
type CacheProp = 'force-cache' | 'no-store' | undefined

export async function serverRequest(suffix: string, method: Method = 'get', data: any = {}, cache: CacheProp = undefined) {

  const res = await fetch(API_URL + suffix, {
    method: method.toUpperCase(),
    cache: cache,
    next: {
      revalidate: 21600
    },
    headers: {
      'Content-Type': 'application/json'
    },
    body: method !== 'get' ? JSON.stringify(data) : null
  })

  if (!res.ok) throw new ApiError({
    message: 'Failed to fetch data'
  })

  const json = await res.json()

  if (json.error) throw new ApiError(json.error)

  return json.response
}

interface ApiErrorObject {
  message: string,
  code?: number
}

class ApiError extends Error {

  api_data: ApiErrorObject

  constructor(data: ApiErrorObject) {
    super(data.message)

    this.api_data = data
  }
}