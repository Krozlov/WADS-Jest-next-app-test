import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import LoginForm from '@/components/LoginForm'

// ─────────────────────────────────────────────────────────────────────────────
// Unit Tests – LoginForm Component
// ─────────────────────────────────────────────────────────────────────────────

describe('LoginForm – Rendering', () => {
  it('renders the Sign In heading', () => {
    render(<LoginForm />)
    expect(screen.getByText('Sign In')).toBeInTheDocument()
  })

  it('renders email and password input fields', () => {
    render(<LoginForm />)
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  it('renders the submit button', () => {
    render(<LoginForm />)
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })

  it('does not show an error message initially', () => {
    render(<LoginForm />)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('LoginForm – Validation', () => {
  it('shows error when submitting with empty fields', async () => {
    render(<LoginForm />)
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Email is required')
    })
  })

  it('shows error for invalid email format', async () => {
    render(<LoginForm />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'notanemail')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('valid email')
    })
  })

  it('shows error when password is empty', async () => {
    render(<LoginForm />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'test@example.com')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Password is required')
    })
  })

  it('shows error when password is less than 6 characters', async () => {
    render(<LoginForm />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'test@example.com')
    await userEvent.type(screen.getByLabelText('Password'), '123')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('at least 6 characters')
    })
  })
})

describe('LoginForm – Submission', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('shows loading state while submitting', async () => {
    render(<LoginForm />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'user@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByRole('button')).toHaveTextContent('Signing in...')
    expect(screen.getByRole('button')).toBeDisabled()

    jest.runAllTimers()
  })

  it('shows success message with correct credentials', async () => {
    jest.useRealTimers()
    render(<LoginForm />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'user@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(
      () => expect(screen.getByText('Login Successful!')).toBeInTheDocument(),
      { timeout: 3000 }
    )
  })

  it('shows error with incorrect credentials', async () => {
    jest.useRealTimers()
    render(<LoginForm />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'wrong@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wrongpass')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(
      () => expect(screen.getByRole('alert')).toHaveTextContent('Invalid email or password'),
      { timeout: 3000 }
    )
  })

  it('calls onSuccess callback when login is successful', async () => {
    jest.useRealTimers()
    const mockOnSuccess = jest.fn()
    render(<LoginForm onSuccess={mockOnSuccess} />)
    await userEvent.type(screen.getByLabelText('Email Address'), 'user@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await waitFor(() => expect(mockOnSuccess).toHaveBeenCalledTimes(1), { timeout: 3000 })
  })
})

describe('LoginForm – Accessibility', () => {
  it('has associated labels for all inputs', () => {
    render(<LoginForm />)
    expect(screen.getByLabelText('Email Address')).toBeTruthy()
    expect(screen.getByLabelText('Password')).toBeTruthy()
  })

  it('email input has correct type', () => {
    render(<LoginForm />)
    expect(screen.getByLabelText('Email Address')).toHaveAttribute('type', 'email')
  })

  it('password input has correct type', () => {
    render(<LoginForm />)
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
  })
})
