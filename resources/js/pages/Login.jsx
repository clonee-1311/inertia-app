import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({ email: '', password: '' });
  const submit = e => { e.preventDefault(); post('/login'); };

  return (
    <form onSubmit={submit}>
      <h1>Login</h1>
      <input type="email" placeholder="Email" value={data.email} onChange={e => setData('email', e.target.value)} />
      <input type="password" placeholder="Password" value={data.password} onChange={e => setData('password', e.target.value)} />
      {errors.email && <p className="error">{errors.email}</p>}
      <button disabled={processing}>Login</button>
    </form>
  );
}