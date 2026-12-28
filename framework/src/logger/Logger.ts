import type { Data } from './Data.js'

abstract class Logger {
  public abstract trace(message: string, data?: Data): void

  public abstract debug(message: string, data?: Data): void

  public abstract info(message: string, data?: Data): void

  public abstract warn(message: string, data?: Data): void

  public abstract error(message: string, data?: Data): void

  public abstract fatal(message: string, data?: Data): void

  public abstract close(): Promise<void>
}

export {
  Logger,
}
