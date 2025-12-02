import { RemoteAuthentication } from "@/data/usecases/authentication/remote-authentication"
import { Authentication } from "@/domain/usecases"
import { makeAxiosHttpClient } from "../../http/axios-http-client-factory"
import { makeApiUrl } from "../../http/api-url-factory"

export const makeRemoteAuthentication = (): Authentication => {
  return new RemoteAuthentication(makeApiUrl('/login'), makeAxiosHttpClient())
}