'use client';
import { useTranslation } from 'react-i18next';

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <div>
      <h2 className="text-2xl font-semibold">{t('hello')}</h2>
      <p className="mt-4 text-gray-600">Welcome to the multilingual dashboard.</p>
    </div>
  );
}
// app/page.tsx
// export default function Home() {
//   return (
//     <iframe
//       src="https://google.com"
//       style={{
//         width: '100vw',
//         height: '100vh',
//         border: 'none',
//       }}
//       title="Google"
//     />
//   );
// }
