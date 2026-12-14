import Link from 'next/link';
import { getUserInfo } from '@/lib/auth';
import { logout } from './actions';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  const { isAdmin } = await getUserInfo();
  if (!isAdmin) return <div className="adlogin">{children}</div>;
  return (
    <div className="ad">
      <aside className="adnav">
        <strong>GLL Admin</strong>
        <Link href="/admin">Cars</Link>
        <Link href="/admin/cars/new">Add car</Link>
        <Link href="/admin/leads">Leads</Link>
        <Link href="/admin/posts">Blog posts</Link>
        <Link href="/admin/offers">Offers</Link>
        <Link href="/admin/admins">Admins</Link>
        <Link href="/admin/settings">Settings</Link>
        <Link href="/" target="_blank">View site</Link>
        <form action={logout}><button className="mini">Log out</button></form>
      </aside>
      <div className="admain">{children}</div>
    </div>
  );
}
