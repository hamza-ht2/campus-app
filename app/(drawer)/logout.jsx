import { useRouter } from 'expo-router';
import { useEffect } from 'react';

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login'); 
  }, []);

  return null; 
}
