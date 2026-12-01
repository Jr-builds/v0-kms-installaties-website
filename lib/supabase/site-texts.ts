import 'server-only'

import { isSupabaseConfigured } from '@/lib/supabase/env'
import { createClient } from '@/lib/supabase/server'

export async function resolveText(key: string, fallback: string): Promise<string> {
  if (!isSupabaseConfigured()) return fallback

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('site_texts')
      .select('value')
      .eq('key', key)
      .maybeSingle()

    if (data?.value?.trim()) return data.value
  } catch {
    // fall through to the local fallback
  }

  return fallback
}
