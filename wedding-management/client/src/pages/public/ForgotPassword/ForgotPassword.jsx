import React, { useState } from 'react';
import Header from '../../../components/common/Header';
import Input from '../../../components/forms/Input';
import Button from '../../../components/buttons/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <Header title="Forgot Password" subtitle="Enter your email to receive password reset instructions" />
      <form>
        <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button type="submit" variant="primary">Send Reset Link</Button>
      </form>
    </div>
  );
};

export default ForgotPassword;
