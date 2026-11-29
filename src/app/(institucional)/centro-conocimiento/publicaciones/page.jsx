import { redirect } from 'next/navigation';

export const metadata = {
  alternates: {
    canonical: 'https://cip.cultura-t.com/centro-conocimiento',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function PublicacionesRedirect() {
  redirect('/centro-conocimiento');
}
