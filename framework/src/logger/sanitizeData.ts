import { serializeErrors } from './serializeErrors.js'
import type { Data } from './Data.js'

const sanitizeData = (data?: Data): Data => {
  const fields = { ...(serializeErrors(data) as Data | undefined) }

  delete fields.level
  delete fields.severity
  delete fields.time
  delete fields.message

  return fields
}

export {
  sanitizeData,
}
