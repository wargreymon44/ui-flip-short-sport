import UserSideBar from '@/components/features/user/user-sidebar';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex justify-center items-center">{children}</div>;
}
