import AdminSideBar from '@/components/features/admin/admin-sidebar';
import UserSideBar from '@/components/features/user/user-sidebar';
import { auth } from '@/lib/auth/auth';

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside>
        {session?.user?.role == 'Admin' && <AdminSideBar />}
        {session?.user?.role == 'User' && <UserSideBar />}
      </aside>
      {children}
    </div>
  );
}
