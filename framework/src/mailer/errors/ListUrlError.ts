import { BaseError } from '../../error/BaseError.js'

class ListUrlError extends BaseError {
  public constructor(property: string, url: string) {
    super(`invalid list ${property} URL "${url}"`)
  }
}

export {
  ListUrlError,
}
