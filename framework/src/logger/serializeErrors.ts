import { stdSerializers } from 'pino'

const serializeErrors = (data: unknown): unknown => {
  const seen = new WeakSet<object>()

  const serialize = (value: unknown): unknown => {
    if (value instanceof Error) {
      return stdSerializers.errWithCause(value)
    }

    if (Array.isArray(value)) {
      if (seen.has(value)) {
        return value
      }

      seen.add(value)

      const items = value.map(serialize)

      seen.delete(value)

      return items
    }

    if (
      typeof value === 'object'
      && value !== null
      && (
        Object.getPrototypeOf(value) === Object.prototype
        || Object.getPrototypeOf(value) === null
      )
    ) {
      if (seen.has(value)) {
        return value
      }

      seen.add(value)

      const entries = Object.fromEntries(
        Object.entries(value).map(([key, item]) => {
          return [key, serialize(item)]
        }),
      )

      seen.delete(value)

      return entries
    }

    return value
  }

  return serialize(data)
}

export {
  serializeErrors,
}
