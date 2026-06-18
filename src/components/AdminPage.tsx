import AdminPanel from './AdminPanel';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-black">
      <AdminPanel open={true} onClose={() => window.location.hash = '#/'} />
    </div>
  );
}
