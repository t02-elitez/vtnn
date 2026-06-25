'use client';

import type { NextPage } from 'next';
import dynamic from 'next/dynamic';

const LoginPage = dynamic(
  () => import('@presentation/ui/modules/login/LoginPage'),
  { ssr: false },
);

const Login: NextPage = () => {
  return <LoginPage />;
};

export default Login;