const exitCode = (code?: number): void => {
  process.exitCode = code
}

export {
  exitCode,
}
