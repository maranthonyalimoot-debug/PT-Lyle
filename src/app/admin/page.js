import { redirect } from 'next/navigation'
import AdminDashboard from '@/components/admin/AdminDashboard'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const supabaseConfigured =
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseConfigured) {
    return <AdminDashboard appointments={[]} packs={[]} waitlist={[]} />
  }

  const { createServerSupabase } = await import('@/lib/supabase-server')
  const sb = createServerSupabase()
  const { data: { user } } = await sb.auth.getUser()

  if (!user)                                  redirect('/login?redirect=/admin')
  if (user.user_metadata?.role !== 'admin')   redirect('/')

  const [apptRes, packRes, waitRes] = await Promise.all([
    sb.from('appointments')
      .select('*, patient:patients(full_name), session_pack:session_packs(remaining_sessions, total_sessions, package_name)')
      .not('status', 'in', '("cancelled","no_show")')
      .order('appointment_date', { ascending: true }),

    sb.from('session_packs')
      .select('*, patient:patients(full_name)')
      .eq('is_active', true)
      .order('remaining_sessions', { ascending: true }),

    sb.from('waitlist')
      .select('*, patient:patients(full_name, phone)')
      .eq('is_active', true)
      .order('urgency_level', { ascending: false }),
  ])

  return (
    <AdminDashboard
      appointments={apptRes.data ?? []}
      packs={packRes.data       ?? []}
      waitlist={waitRes.data    ?? []}
    />
  )
}
