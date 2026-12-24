const exit = (code?: number): never => {
  return process.exit(code)
}

export {
  exit,
}
