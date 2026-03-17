import AdminSideBar from '@/components/features/admin/admin-sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside></aside>
      {children}
    </div>
  );
}
