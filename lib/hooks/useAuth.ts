import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { showMessage } from '../utils/showMessage';

import { LoginMethod } from '~/types/types';
const supabase = createClient(
  'https://ijvxnysxltrxppnwmxpp.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqdnhueXN4bHRyeHBwbndteHBwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkxODc4NzUsImV4cCI6MjA1NDc2Mzg3NX0.OB82g7bpRjK-vNFDYoMuJ6QAh2zlREVMlYSPjopI_M4'
);

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const signUpWithEmail = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const signUpWithPhone = async ({
    countryCode,
    phoneNumber,
    password,
  }: {
    countryCode: string;
    phoneNumber: string;
    password: string;
  }) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase.auth.signUp({
        phone: `${countryCode}${phoneNumber}`,
        password,
      });

      if (error) {
        showMessage({
          message: error.message,
          type: 'error',
        });
        return null;
      }

      router.push('/logged');
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        showMessage({
          message: error.message,
          type: 'error',
        });

        return null;
      }

      router.push('/logged');
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const signInWithPhone = async (phone: { countryCode: string; phoneNumber: string }) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase.auth.signInWithOtp({
        phone: `${phone.countryCode}${phone.phoneNumber}`,
      });

      if (error) {
        showMessage({
          message: error.message,
          type: 'error',
        });
        return null;
      }

      router.push('/logged');
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (identifier: string, method: LoginMethod) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(identifier);

      if (error) {
        showMessage({
          message: error.message,
          type: 'error',
        });
        throw error;
      }

      showMessage({
        message: 'Recovery instructions sent',
        type: 'success',
      });
    } catch (error) {
      showMessage({
        message: 'Failed to process password recovery request',
        type: 'error',
      });
      throw error;
    }
  };

  return {
    signUpWithEmail,
    signUpWithPhone,
    signInWithEmail,
    signInWithPhone,
    loading,
    error,
    forgotPassword,
  };
}
