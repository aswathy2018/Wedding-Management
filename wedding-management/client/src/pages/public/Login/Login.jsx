import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { setCredentials, setLoading, setError, clearError } from '../../../redux/slices/authSlice';
import { authService } from '../../../services/authService';
import { validateLoginForm } from '../../../validations';
import './Login.css';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // 'enter' → 'visible' on mount, 'exit' on submit success
  const [cardState, setCardState] = useState('card-enter');

  // Double rAF: first frame paints card-enter (off-screen),
  // second frame triggers the transition to card-visible (center)
  useEffect(() => {
    let id1, id2;
    id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setCardState('card-visible'));
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    if (error) dispatch(clearError());
  };

  // Play exit animation, then navigate after transition completes
  const exitAndNavigate = (path) => {
    setCardState('card-exit');
    setTimeout(() => navigate(path), 520);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { valid, errors } = validateLoginForm(formData);
    if (!valid) {
      setFieldErrors(errors);
      return;
    }

    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const response = await authService.login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      if (response.success) {
        dispatch(setCredentials({ user: response.data.user, token: response.data.token }));

        const role = response.data.user.role;
        if (role === 'admin') exitAndNavigate('/admin/dashboard');
        else if (role === 'artist') exitAndNavigate('/artist/dashboard');
        else exitAndNavigate('/customer/dashboard');
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || err.message || 'Login failed. Please try again.';
      dispatch(setError(message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const isExiting = cardState === 'card-exit';

  return (
    <div className="auth-page">
      <div className={`auth-card ${cardState}`}>
        {/* Header */}
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to continue to Ethereal</p>
        </div>

        {/* Global error */}
        {error && (
          <div className="form-alert error" role="alert">
            <AlertCircle size={16} className="alert-icon" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={16} className="input-icon" />
              <input
                id="login-email"
                type="email"
                name="email"
                className="has-icon"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>
            {fieldErrors.email && (
              <span className="field-error">
                <AlertCircle size={13} /> {fieldErrors.email}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                className="has-icon"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {fieldErrors.password && (
              <span className="field-error">
                <AlertCircle size={13} /> {fieldErrors.password}
              </span>
            )}
          </div>

          {/* Forgot password */}
          <div className="auth-actions">
            <Link to="/forgot-password" className="forgot-password">
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-auth"
            id="login-submit-btn"
            disabled={loading || isExiting}
          >
            {loading ? <span className="spinner" /> : null}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <p className="auth-footer">
          Don&apos;t have an account?{' '}
          <Link to="/register">Create one now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
