import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { googleLogin } from '@/features/auth/api/auth.api';
import { initGoogleAuth } from '@/shared/lib/google/googleAuth';
import { useUsersStore } from '@/entities/user';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';

export const useLogin = () => {
  const router = useRouter();
  const login = useUsersStore((state) => state.login);
  const t = useTranslations('login');

  const { mutate, isPending } = useMutation({
    mutationFn: googleLogin,
    onSuccess: (res) => {
      login({
        id: res.data.user.id,
        email: res.data.user.email,
        // 닉네임은 가입 직후 비어 있을 수 있어 빈 문자열로 둔다 (화면에 임시 문구가 노출되지 않도록)
        name: res.data.user.nickname ?? '',
        role: res.data.user.role,
        image: res.data.user.avatarEmoji || res.data.user.image || undefined,
      });
      router.push('/');
    },
    onError: (error) => {
      console.error('Login failed:', error);
      toast.error(t('loginError'));
    },
  });

  /**
   * 구글 로그인
   **/
  const onGoogleLogin = () => {
    if (isPending) return;

    if (!window.google?.accounts) {
      console.error('Google SDK not loaded');
      return;
    }

    initGoogleAuth((res) => {
      mutate({ id_token: res.credential });
    });

    window.google.accounts.id.prompt();
  };

  return { isPending, onGoogleLogin };
};
