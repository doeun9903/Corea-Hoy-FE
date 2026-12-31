import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// 사이트 링크를 카카오톡·슬랙·노션 등에 붙였을 때 보이는 미리보기 이미지.
// 기사 페이지처럼 자체 이미지가 없는 모든 페이지에 기본으로 쓰인다.
// 기본 폰트가 한글을 지원하지 않아 문구는 서비스 대상 언어인 스페인어로 작성했다.
export const alt = 'Corea Hoy - Noticias y cultura de Corea, en español';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  // process.cwd()는 Next.js 프로젝트 루트. 마스코트를 data URL로 넣는다.
  const mascot = await readFile(join(process.cwd(), 'public/images/characters/mascot-cheer.png'));
  const mascotSrc = `data:image/png;base64,${mascot.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 96px',
        background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 680 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            fontWeight: 600,
            color: '#15803d',
            letterSpacing: 2,
          }}
        >
          K-POP · DRAMA · NOTICIAS · CULTURA
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 20,
            fontSize: 120,
            fontWeight: 800,
            color: '#111827',
            lineHeight: 1,
          }}
        >
          Corea Hoy
        </div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 34, color: '#4b5563' }}>
          Noticias y cultura de Corea, en español
        </div>
      </div>
      <img src={mascotSrc} width={327} height={293} alt="" />
    </div>,
    { ...size },
  );
}
