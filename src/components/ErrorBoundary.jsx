import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-page">
          <h2>Something went wrong.</h2>
          <p>{this.state.error?.message}</p>
          <button className="button" onClick={() => this.setState({ hasError: false, error: null })}>
            Try Again
          </button>
        </main>
      )
    }

    return this.props.children
  }
}
