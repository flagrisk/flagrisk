import { makeRedirectUri } from 'expo-auth-session';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { useState } from 'react';

import { showMessage } from '../utils/showMessage';
import { supabaseClient } from '../utils/supabaseClient';

import { LoginMethod } from '~/types/types';

const getRedirectUrl = (path: string) => {
  const redirectUri = makeRedirectUri({
    scheme: Constants.expoConfig?.scheme as string,
    path,
  });

  return redirectUri;
};

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const signUpWithEmail = async ({
    email,
    password,
    fullName,
  }: {
    email: string;
    password: string;
    fullName: string;
  }) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            fullName,
          },
          emailRedirectTo: getRedirectUrl(''),
        },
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
    fullName,
  }: {
    countryCode: string;
    phoneNumber: string;
    password: string;
    fullName: string;
  }) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabaseClient.auth.signUp({
        phone: `${countryCode}${phoneNumber}`,
        password,
        options: {
          data: {
            fullName,
          },
        },
      });

      if (error) {
        showMessage({
          message: error.message,
          type: 'error',
        });
        return null;
      }

      router.push('/dashboard');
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

      const { data, error } = await supabaseClient.auth.signInWithPassword({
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

      router.push('/dashboard');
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

      const { data, error } = await supabaseClient.auth.signInWithOtp({
        phone: `${phone.countryCode}${phone.phoneNumber}`,
      });

      if (error) {
        showMessage({
          message: error.message,
          type: 'error',
        });
        return null;
      }

      router.push('/dashboard');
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
      const { error } = await supabaseClient.auth.resetPasswordForEmail(identifier, {
        redirectTo: getRedirectUrl('recover-password'),
      });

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

  const signOut = async () => {
    try {
      setLoading(true);
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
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
    signOut,
  };
}
