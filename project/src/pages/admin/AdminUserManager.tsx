import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Trash2, UserPlus, Eye, EyeOff, Mail, Lock, RefreshCw } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { supabase } from '../../lib/supabase';

interface Admin {
  id: string;
  email: string;
  created_at: string;
}

export default function AdminUserManager() {
  const { navigateTo } = useNavigation();
  const [loading, setLoading] = useState<boolean>(false);
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [message, setMessage] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  const [newAdmin, setNewAdmin] = useState({
    email: '',
    password: ''
  });

  // Load daftar admin dari Supabase Auth
  const loadAdmins = async (): Promise<void> => {
    setLoading(true);
    try {
      // Ambil dari table admin_roles yang sudah terhubung dengan auth.users
      const { data, error } = await supabase
        .from('admin_roles')
        .select('id, email, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      setAdmins(data || []);
      setMessage('✓ Data admin berhasil dimuat');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setMessage('✗ Error loading admins: ' + errorMessage);
      console.error('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Tambah admin baru dengan Supabase Auth
  const createAdmin = async (): Promise<void> => {
    // Validasi input
    if (!newAdmin.email || !newAdmin.password) {
      setMessage('✗ Email dan password wajib diisi!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    // Trim whitespace dari email
    const cleanEmail = newAdmin.email.trim().toLowerCase();

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setMessage('✗ Format email tidak valid!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    if (newAdmin.password.length < 6) {
      setMessage('✗ Password minimal 6 karakter!');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setLoading(true);
    try {
      // 1. Buat user di Supabase Auth (password otomatis di-hash)
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: newAdmin.email,
        password: newAdmin.password,
        options: {
          data: {
            role: 'admin'
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        // 2. Simpan ke table admin_roles
        const { error: dbError } = await supabase
          .from('admin_roles')
          .insert([
            {
              id: authData.user.id,
              email: newAdmin.email
            }
          ]);

        if (dbError) throw dbError;

        setMessage('✓ Admin baru berhasil dibuat! Password sudah di-hash dengan aman.');
        setNewAdmin({ email: '', password: '' });
        await loadAdmins();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      // Handle specific errors
      if (errorMessage.includes('already registered')) {
        setMessage('✗ Email sudah terdaftar!');
      } else if (errorMessage.includes('duplicate key')) {
        setMessage('✗ Admin dengan email ini sudah ada!');
      } else {
        setMessage('✗ Error: ' + errorMessage);
      }
      
      console.error('Create error:', error);
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 4000);
    }
  };

  // Hapus admin
  const deleteAdmin = async (id: string, email: string): Promise<void> => {
    if (!confirm(`Apakah Anda yakin ingin menghapus admin: ${email}?\n\nPeringatan: Akun ini tidak akan bisa login lagi!`)) {
      return;
    }

    setLoading(true);
    try {
      // Hapus dari table admin_roles
      // User di auth.users akan otomatis terhapus karena ON DELETE CASCADE
      const { error } = await supabase
        .from('admin_roles')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setMessage('✓ Admin berhasil dihapus!');
      await loadAdmins();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setMessage('✗ Error: ' + errorMessage);
      console.error('Delete error:', error);
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigateTo('admin')}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft size={18} />
                Kembali
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Kelola Admin</h1>
                <p className="text-gray-600">Tambah dan kelola akun admin dengan Supabase Auth</p>
              </div>
            </div>
            <button
              onClick={loadAdmins}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
          
          {message && (
            <div className={`p-3 rounded-lg ${
              message.includes('✓') ? 'bg-green-50 text-green-700 border border-green-200' : 
              message.includes('✗') ? 'bg-red-50 text-red-700 border border-red-200' : 
              'bg-blue-50 text-blue-700 border border-blue-200'
            }`}>
              {message}
            </div>
          )}
        </div>

        {/* Form Tambah Admin Baru */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus className="text-[#D4AF37]" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Tambah Admin Baru</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Mail size={16} className="text-[#D4AF37]" />
                Email Admin
              </label>
              <input
                type="email"
                value={newAdmin.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  setNewAdmin({ ...newAdmin, email: e.target.value })
                }
                placeholder="admin@tailorjogja.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent"
                disabled={loading}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Lock size={16} className="text-[#D4AF37]" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={newAdmin.password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    setNewAdmin({ ...newAdmin, password: e.target.value })
                  }
                  placeholder="Minimal 6 karakter"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent pr-10"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                🔒 Password akan otomatis di-hash oleh Supabase
              </p>
            </div>
          </div>

          <button
            onClick={createAdmin}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#B8941F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={18} />
            {loading ? 'Menyimpan...' : 'Tambah Admin'}
          </button>
        </div>

        {/* Daftar Admin */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Daftar Admin</h2>
          
          {loading && admins.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <RefreshCw className="animate-spin mx-auto mb-2" size={24} />
              Loading...
            </div>
          ) : admins.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <UserPlus className="mx-auto mb-2 text-gray-400" size={32} />
              <p>Belum ada admin yang terdaftar</p>
              <p className="text-sm text-gray-400 mt-1">Tambahkan admin pertama Anda di atas</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Dibuat Pada</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {admins.map((admin) => (
                    <tr key={admin.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Mail size={16} className="text-[#D4AF37]" />
                          {admin.email}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {new Date(admin.created_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => deleteAdmin(admin.id, admin.email)}
                          disabled={loading}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="text-blue-500 mt-0.5">🔐</div>
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">Keamanan Supabase Auth:</p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>Password di-hash otomatis</strong> - Tidak ada plain text password</li>
                <li><strong>Session management</strong> - Token JWT aman</li>
                <li>Admin baru langsung dapat login setelah dibuat</li>
                <li>Password minimal 6 karakter (recommended: 8+ karakter)</li>
                <li>Penghapusan admin bersifat permanen</li>
                <li>Email harus unik dan valid</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}