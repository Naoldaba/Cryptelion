import React from 'react';
import Head from 'next/head';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthForm from '@/features/auth/AuthForm';

export default function LoginPage() {
  return (
    <>
      <Head>
        <title>Login · Cryptelion</title>
      </Head>
      <Navbar />
      <AuthForm mode="login" />
      <Footer />
    </>
  );
}
