import { Image } from 'lucide-react'
import { AdminLayout } from '../../components/AdminLayout'

export function MediaPage(){return <AdminLayout title="Media library"><div className="admin-panel empty-state"><Image/><p>Connect Supabase Storage to upload and organize project media.</p></div></AdminLayout>}
