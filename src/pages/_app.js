import { useEffect } from 'react';
import { useRouter } from 'next/router';
import useAuthStore from '../lib/auth';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    // Load auth from storage on app start
    useAuthStore.getState().loadFromStorage();
  }, []);

  return <Component {...pageProps} />;
}
