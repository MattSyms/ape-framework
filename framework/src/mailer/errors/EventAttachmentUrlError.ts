import { BaseError } from '../../error/BaseError.js'

class EventAttachmentUrlError extends BaseError {
  public constructor(url: string) {
    super(`invalid event attachment URL "${url}"`)
  }
}

export {
  EventAttachmentUrlError,
}
