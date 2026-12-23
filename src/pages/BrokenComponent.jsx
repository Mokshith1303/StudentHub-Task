function BrokenComponent() {
  throw new Error('BrokenComponent intentionally threw during render.')
}

export default BrokenComponent
