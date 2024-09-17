import React from 'react';
import Head from 'next/head';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RequireAuth from '@/features/auth/RequireAuth';
import PortfolioView from '@/features/portfolio/PortfolioView';

export default function PortfolioPage() {
  return (
    <>
      <Head>
        <title>Portfolio · Cryptelion</title>
      </Head>
      <Navbar />
      <RequireAuth>
        <PortfolioView />
      </RequireAuth>
      <Footer />
    </>
  );
}
