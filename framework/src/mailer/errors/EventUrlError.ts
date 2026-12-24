import { BaseError } from '../../error/BaseError.js'

class EventUrlError extends BaseError {
  public constructor(url: string) {
    super(`invalid event URL "${url}"`)
  }
}

export {
  EventUrlError,
}
