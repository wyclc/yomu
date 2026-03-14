import Navbar from '@/components/layout/Navbar';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
