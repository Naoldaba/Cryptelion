import React from 'react';
import Head from 'next/head';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RequireAuth from '@/features/auth/RequireAuth';
import AlertsView from '@/features/alerts/AlertsView';

export default function AlertsPage() {
  return (
    <>
      <Head>
        <title>Alerts · Cryptelion</title>
      </Head>
      <Navbar />
      <RequireAuth>
        <AlertsView />
      </RequireAuth>
      <Footer />
    </>
  );
}
