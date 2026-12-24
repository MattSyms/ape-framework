import { destination, pino, stdTimeFunctions } from 'pino'
import pretty from 'pino-pretty'
import { Format } from '../../Format.js'
import { Level } from '../../Level.js'
import { Logger } from '../../Logger.js'
import { serializeErrors } from '../../serializeErrors.js'
import { Severity } from '../../Severity.js'
import type { Logger as PinoLogger } from 'pino'

class StdoutLogger extends Logger {
  private readonly logger: PinoLogger

  private readonly context: object | undefined

  public constructor(params?: {
    format?: Format,
    level?: Level,
    context?: object,
  }) {
    super()

    const format = params?.format ?? Format.AUTO

    const prettyFormat = format === Format.PRETTY
      || format === Format.AUTO && process.stdout.isTTY

    const stream = prettyFormat
      ? pretty({ messageKey: 'message', sync: true })
      : destination(process.stdout.fd)

    this.logger = pino({
      enabled: params?.level !== Level.OFF,
      level: params?.level ?? Level.INFO,
      messageKey: 'message',
      timestamp: stdTimeFunctions.isoTime,
      serializers: {
        data: serializeErrors,
      },
      formatters: {
        level: (label) => {
          const severity = Severity[
            label.toUpperCase() as keyof typeof Severity
          ]

          return {
            level: label,
            ...prettyFormat
              ? {}
              : { severity },
          }
        },
        bindings: () => { return {} },
      },
    }, stream)

    this.context = params?.context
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
  StdoutLogger,
}
