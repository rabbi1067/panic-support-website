import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AuthScreen from './AuthScreen';

const signInMock = vi.fn().mockResolvedValue(undefined);
vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    signIn: signInMock, signUp: vi.fn(), resetPassword: vi.fn(),
    signInWithGoogle: vi.fn(),
  }),
}));

describe('AuthScreen password visibility', () => {
  it('toggles without submitting and re-hides after leaving sign-in', () => {
    render(<AuthScreen />);
    const pw = screen.getByLabelText(/password/i, { selector: 'input' });
    fireEvent.change(pw, { target: { value: 'secret123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    expect(pw).toHaveAttribute('type', 'text');
    fireEvent.click(screen.getByRole('button', { name: /forgot your password/i }));
    fireEvent.click(screen.getByRole('button', { name: /back to sign in/i }));
    expect(screen.getByLabelText(/password/i, { selector: 'input' })).toHaveAttribute('type', 'password');
  });
  it('re-hides when switching to sign-up', () => {
    render(<AuthScreen />);
    fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
    fireEvent.click(screen.getByRole('button', { name: /create an account/i }));
    expect(screen.getByLabelText(/password/i, { selector: 'input' })).toHaveAttribute('type', 'password');
  });
});

describe('AuthScreen mobile keyboard hints', () => {
  const hint = (label: RegExp) =>
    screen.getByLabelText(label, { selector: 'input' }).getAttribute('enterkeyhint');

  it('leads from email to password, and sends when only the email is asked for', () => {
    render(<AuthScreen />);
    expect(hint(/email/i)).toBe('next');
    expect(hint(/password/i)).toBe('done');
    fireEvent.click(screen.getByRole('button', { name: /forgot your password/i }));
    expect(hint(/email/i)).toBe('send');
  });
});

describe('AuthScreen remember-me / shared device (F18)', () => {
  it('defaults to remember-me and passes the choice to sign-in', async () => {
    localStorage.clear();
    render(<AuthScreen onGuestHelp={() => {}} />);
    const box = screen.getByRole('checkbox', {
      name: /remember me on this device/i,
    });
    expect(box).toBeChecked();
    // Guest help is never gated by the persistence choice.
    expect(
      screen.getByRole('button', { name: /panic|guest|calm/i }),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/email/i, { selector: 'input' }), {
      target: { value: 'a@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/password/i, { selector: 'input' }), {
      target: { value: 'secret123' },
    });
    fireEvent.click(box);
    expect(box).not.toBeChecked();
    expect(screen.getByText(/Shared device:/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^sign in$/i }));
    expect(signInMock).toHaveBeenCalledWith('a@example.com', 'secret123', {
      rememberMe: false,
    });
  });
});
