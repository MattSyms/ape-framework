import { destination, pino, stdTimeFunctions } from 'pino'
import { Level } from '../../Level.js'
import { Logger } from '../../Logger.js'
import { serializeErrors } from '../../serializeErrors.js'
import { Severity } from '../../Severity.js'
import { initFile } from './initFile.js'
import type { Logger as PinoLogger } from 'pino'

class FileLogger extends Logger {
  private readonly logger: PinoLogger

  private readonly context: object | undefined

  public constructor(params: {
    path: string,
    level?: Level,
    context?: object,
  }) {
    super()

    initFile(params.path)

    const stream = destination(params.path)

    this.logger = pino({
      enabled: params.level !== Level.OFF,
      level: params.level ?? Level.INFO,
      messageKey: 'message',
      timestamp: stdTimeFunctions.isoTime,
      serializers: {
        data: serializeErrors,
      },
      formatters: {
        level: (label) => {
          return {
            level: label,
            severity: Severity[label.toUpperCase() as keyof typeof Severity],
          }
        },
        bindings: () => { return {} },
      },
    }, stream)

    this.context = params.context
  }

  public trace(message: string, data?: Record<string, unknown>): void {
    this.logger.trace(this.getPayload(message, data))
  }

  public debug(message: string, data?: Record<string, unknown>): void {
    this.logger.debug(this.getPayload(message, data))
  }

  public info(message: string, data?: Record<string, unknown>): void {
    this.logger.info(this.getPayload(message, data))
  }

  public warn(message: string, data?: Record<string, unknown>): void {
    this.logger.warn(this.getPayload(message, data))
  }

  public error(message: string, data?: Record<string, unknown>): void {
    this.logger.error(this.getPayload(message, data))
  }

  public fatal(message: string, data?: Record<string, unknown>): void {
    this.logger.fatal(this.getPayload(message, data))
  }

  public async close(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.logger.flush((error) => {
        if (error) {
          reject(error)
        }
        resolve()
      })
    })
  }

  private getPayload(message: string, data?: Record<string, unknown>): object {
    return {
      ...this.context,
      message,
      data,
    }
  }
}

export {
  FileLogger,
}
