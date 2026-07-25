import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { User, Mail, Phone, Lock, Eye, EyeOff, Briefcase, AlertCircle } from 'lucide-react';
import { setCredentials, setLoading, setError, clearError } from '../../../redux/slices/authSlice';
import { authService } from '../../../services/authService';
import { validateRegisterForm } from '../../../validations';
import '../Login/Login.css';
import './Register.css';

const SPECIALIZATIONS = [
  'Makeup Artist',
  'Photographer',
  'Decorator',
  'DJ',
  'Catering',
  'Other',
];

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
    specialization: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 'card-enter' → 'card-visible' on mount, 'card-exit' on success
  const [cardState, setCardState] = useState('card-enter');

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

  // Play exit animation then navigate
  const exitAndNavigate = (path) => {
    setCardState('card-exit');
    setTimeout(() => navigate(path), 520);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (error) dispatch(clearError());
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({ ...prev, role, specialization: '' }));
    if (fieldErrors.role || fieldErrors.specialization) {
      setFieldErrors((prev) => ({ ...prev, role: '', specialization: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { valid, errors } = validateRegisterForm(formData);
    if (!valid) {
      setFieldErrors(errors);
      return;
    }

    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        phone: formData.phone.trim(),
        role: formData.role,
      };

      if (formData.role === 'artist') {
        payload.specialization = formData.specialization;
      }

      const response = await authService.register(payload);

      if (response.success) {
        dispatch(setCredentials({ user: response.data.user, token: response.data.token }));

        const role = response.data.user.role;
        if (role === 'artist') exitAndNavigate('/artist/dashboard');
        else exitAndNavigate('/customer/dashboard');
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || err.message || 'Registration failed. Please try again.';
      dispatch(setError(message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="auth-page">
      <div className={`auth-card register-card ${cardState}`}>
        {/* Header */}
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join Ethereal and start your journey</p>
        </div>

        {/* Global error */}
        {error && (
          <div className="form-alert error" role="alert">
            <AlertCircle size={16} className="alert-icon" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          {/* Segmented Toggle Role Selector */}
          <div className="form-group role-selector-group">
            <label className="role-selector-label">I am registering as</label>
            <div className="segmented-toggle">
              <div className={`toggle-slider ${formData.role === 'artist' ? 'slide-right' : ''}`} />
              <button
                type="button"
                className={`toggle-option ${formData.role === 'customer' ? 'active' : ''}`}
                onClick={() => handleRoleChange('customer')}
              >
                Customer
              </button>
              <button
                type="button"
                className={`toggle-option ${formData.role === 'artist' ? 'active' : ''}`}
                onClick={() => handleRoleChange('artist')}
              >
                Staff
              </button>
            </div>
            {fieldErrors.role && (
              <span className="field-error">
                <AlertCircle size={13} /> {fieldErrors.role}
              </span>
            )}
          </div>

          {/* Specialization (only for Staff / Artist) */}
          <div className={`specialization-wrapper${formData.role === 'artist' ? ' visible' : ''}`}>
            <div className="form-group">
              <label htmlFor="specialization">Your Specialization</label>
              <div className="input-wrapper">
                <Briefcase size={16} className="input-icon" />
                <select
                  id="specialization"
                  name="specialization"
                  className="has-icon"
                  value={formData.specialization}
                  onChange={handleChange}
                >
                  <option value="">Select Specialization</option>
                  {SPECIALIZATIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              {fieldErrors.specialization && (
                <span className="field-error">
                  <AlertCircle size={13} /> {fieldErrors.specialization}
                </span>
              )}
            </div>
          </div>

          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="register-name">Full Name</label>
            <div className="input-wrapper">
              <User size={16} className="input-icon" />
              <input
                id="register-name"
                type="text"
                name="name"
                className="has-icon"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>
            {fieldErrors.name && (
              <span className="field-error">
                <AlertCircle size={13} /> {fieldErrors.name}
              </span>
            )}
          </div>

          {/* Email + Phone */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="register-email">Email Address</label>
              <div className="input-wrapper">
                <Mail size={16} className="input-icon" />
                <input
                  id="register-email"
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

            <div className="form-group">
              <label htmlFor="register-phone">
                Phone <span style={{ fontWeight: 300, textTransform: 'none', fontSize: '0.72rem' }}>(optional)</span>
              </label>
              <div className="input-wrapper">
                <Phone size={16} className="input-icon" />
                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  className="has-icon"
                  placeholder="10-digit number"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  maxLength={10}
                />
              </div>
              {fieldErrors.phone && (
                <span className="field-error">
                  <AlertCircle size={13} /> {fieldErrors.phone}
                </span>
              )}
            </div>
          </div>

          {/* Password + Confirm Password */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <div className="input-wrapper">
                <Lock size={16} className="input-icon" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="has-icon"
                  placeholder="Min. 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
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

            <div className="form-group">
              <label htmlFor="register-confirm-password">Confirm Password</label>
              <div className="input-wrapper">
                <Lock size={16} className="input-icon" />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  className="has-icon"
                  placeholder="Repeat password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <span className="field-error">
                  <AlertCircle size={13} /> {fieldErrors.confirmPassword}
                </span>
              )}
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="btn-auth" id="register-submit-btn" disabled={loading || cardState === 'card-exit'}>
            {loading ? <span className="spinner" /> : null}
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        {/* Footer */}
        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
