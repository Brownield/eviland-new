import { serverRequest } from '@/app/lib/server-request'
import { serverRequestNew } from '@/app/lib/server-request_new'

export async function mainFx() {
  return await serverRequest('common.main')
}

export async function modPackFx(name: string) {
  return await serverRequestNew('servers/server', 'post', { name: name })
}

export async function modPackOnlineFx(name: string) {
  return await serverRequest('modpacks.online', 'post', { mod_pack_name: name }, 'no-store')
}

export async function launcherFx() {
  return await serverRequest('common.launcher')
}

export async function donateFx(mod_pack_name: string) {
  return await serverRequestNew('donate/one', 'post', { name: mod_pack_name }, 'no-store')
}