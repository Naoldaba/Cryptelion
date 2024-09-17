import React from 'react';
import Head from 'next/head';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AuthForm from '@/features/auth/AuthForm';

export default function RegisterPage() {
  return (
    <>
      <Head>
        <title>Sign up · Cryptelion</title>
      </Head>
      <Navbar />
      <AuthForm mode="register" />
      <Footer />
    </>
  );
}
