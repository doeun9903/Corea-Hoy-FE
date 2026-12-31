'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';

// 개인정보처리방침. 문장이 길어 번역 JSON 대신 언어별 내용을 이 파일에 둔다.
// 내용은 실제 저장 데이터(prisma/schema.prisma)와 쿠키 설정을 기준으로 작성했다.

interface Section {
  title: string;
  items: string[];
}

interface PrivacyContent {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: Section[];
  contact: { title: string; text: string; link: string };
}

const CONTENT: Record<'ko' | 'es', PrivacyContent> = {
  ko: {
    title: '개인정보처리방침',
    effectiveDate: '시행일: 2026년 12월 25일',
    intro:
      'Corea Hoy(이하 "서비스")는 이용자의 개인정보를 중요하게 생각하며, 서비스 제공에 꼭 필요한 정보만 수집합니다.',
    sections: [
      {
        title: '1. 수집하는 정보',
        items: [
          'Google 로그인 시: 이메일 주소, 이름(닉네임), Google 계정 식별값',
          '서비스 이용 중: 작성한 댓글, 좋아요 기록, 프로필 아바타 설정',
          '피드백 제출 시: 피드백 내용, 답변을 위해 직접 입력한 이메일(선택)',
          '조회수 중복 방지: 로그인하지 않은 경우 IP 주소와 날짜를 조합한 값',
        ],
      },
      {
        title: '2. 이용 목적',
        items: [
          '회원 식별과 로그인 유지',
          '댓글·좋아요 등 커뮤니티 기능 제공',
          '피드백 확인과 답변, 서비스 개선',
          '조회수 집계',
        ],
      },
      {
        title: '3. 보관 기간과 삭제',
        items: [
          '회원 정보는 탈퇴할 때까지 보관하며, 마이페이지에서 탈퇴하면 회원 정보와 댓글·좋아요 기록이 함께 삭제됩니다.',
          '피드백은 서비스 개선을 위해 보관될 수 있으며, 삭제를 원하면 아래 문의처로 요청할 수 있습니다.',
        ],
      },
      {
        title: '4. 쿠키와 브라우저 저장소',
        items: [
          '로그인 유지를 위해 스크립트에서 읽을 수 없는(httpOnly) 쿠키를 7일간 사용합니다.',
          '언어 설정과 로그인 상태 표시를 위해 브라우저 저장소(localStorage)를 사용합니다.',
          '광고나 행동 추적용 쿠키는 사용하지 않습니다.',
        ],
      },
      {
        title: '5. 외부 서비스',
        items: [
          'Google: 로그인 인증',
          'Supabase: 데이터베이스 보관',
          'Render·Vercel: 서버와 웹사이트 호스팅',
          '수집한 개인정보를 판매하거나 광고 목적으로 제3자에게 제공하지 않습니다.',
        ],
      },
    ],
    contact: {
      title: '6. 문의',
      text: '개인정보 관련 문의나 삭제 요청은 피드백 페이지로 보내주세요.',
      link: '피드백 보내기',
    },
  },
  es: {
    title: 'Política de privacidad',
    effectiveDate: 'Vigente desde: 25 de diciembre de 2026',
    intro:
      'Corea Hoy (en adelante, "el servicio") valora tu privacidad y solo recopila la información necesaria para ofrecer el servicio.',
    sections: [
      {
        title: '1. Información que recopilamos',
        items: [
          'Al iniciar sesión con Google: correo electrónico, nombre (apodo) e identificador de la cuenta de Google',
          'Durante el uso: comentarios, "me gusta" y configuración del avatar de perfil',
          'Al enviar comentarios: el contenido y, de forma opcional, el correo que ingreses para recibir respuesta',
          'Para evitar vistas duplicadas: si no has iniciado sesión, un valor que combina tu dirección IP y la fecha',
        ],
      },
      {
        title: '2. Finalidad',
        items: [
          'Identificarte y mantener tu sesión',
          'Ofrecer funciones de comunidad como comentarios y "me gusta"',
          'Revisar y responder comentarios, y mejorar el servicio',
          'Contar las vistas de los artículos',
        ],
      },
      {
        title: '3. Conservación y eliminación',
        items: [
          'Conservamos tu cuenta hasta que la elimines. Al darte de baja desde Mi página, se eliminan tu cuenta, tus comentarios y tus "me gusta".',
          'Los comentarios enviados por el formulario pueden conservarse para mejorar el servicio; puedes solicitar su eliminación en el contacto indicado abajo.',
        ],
      },
      {
        title: '4. Cookies y almacenamiento del navegador',
        items: [
          'Usamos una cookie httpOnly (no accesible desde scripts) durante 7 días para mantener tu sesión.',
          'Usamos el almacenamiento del navegador (localStorage) para el idioma y el estado de sesión.',
          'No usamos cookies de publicidad ni de seguimiento.',
        ],
      },
      {
        title: '5. Servicios externos',
        items: [
          'Google: autenticación',
          'Supabase: almacenamiento de la base de datos',
          'Render y Vercel: alojamiento del servidor y del sitio web',
          'No vendemos ni compartimos tu información personal con terceros con fines publicitarios.',
        ],
      },
    ],
    contact: {
      title: '6. Contacto',
      text: 'Para consultas o solicitudes de eliminación, escríbenos desde la página de comentarios.',
      link: 'Enviar comentarios',
    },
  },
};

export function PrivacyPage() {
  const locale = useLocale();
  const c = CONTENT[locale === 'es' ? 'es' : 'ko'];

  return (
    <article className="mx-auto max-w-[48rem] py-[3rem] px-[0.5rem] text-gray-800">
      <h1 className="text-[1.6rem] font-bold text-gray-900">{c.title}</h1>
      <p className="mt-[0.5rem] text-sm text-gray-500">{c.effectiveDate}</p>
      <p className="mt-[1.5rem] leading-relaxed">{c.intro}</p>

      {c.sections.map((section) => (
        <section key={section.title} className="mt-[2rem]">
          <h2 className="text-lg font-bold text-gray-900">{section.title}</h2>
          <ul className="mt-[0.75rem] list-disc space-y-[0.4rem] pl-[1.25rem] leading-relaxed">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-[2rem]">
        <h2 className="text-lg font-bold text-gray-900">{c.contact.title}</h2>
        <p className="mt-[0.75rem] leading-relaxed">{c.contact.text}</p>
        <Link
          href="/feedback"
          className="mt-[1rem] inline-block rounded-xl bg-black px-[1.25rem] py-[0.75rem] text-sm font-bold text-white"
        >
          {c.contact.link}
        </Link>
      </section>
    </article>
  );
}
