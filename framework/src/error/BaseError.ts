class BaseError extends Error {
  public constructor(message: string) {
    super(message)
    Object.defineProperty(this, 'name', {
      value: new.target.name,
      writable: true,
      configurable: true,
    })
    Error.captureStackTrace(this, new.target)
    Object.setPrototypeOf(this, new.target.prototype)
  }
}

export {
  BaseError,
}
