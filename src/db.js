import {createClient} from '@supabase/supabase-js';export const db=createClient(import.meta.env.VITE_SUPABASE_URL||'https://lqkccxoqkhjsrkbzbqhy.supabase.co',import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY||"sb_publishable_KrN7Wtna0pSVXXmozhr-fA_0c9zr6Os",{global:{fetch:(url,init)=>fetch(url,{...init,cache:'no-store'})},auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'sonrisa-patient-v1'}});export async function checked(p){const {data,error}=await p;if(error)throw error;return data;}
// Block local access even when the revocation endpoint is offline.
export async function logout(scope='local') {
  try {
    const {error}=await db.auth.signOut({scope})
    if (!error) return
  } catch {}
  try {
    for (const suffix of ['', '-user', '-code-verifier']) localStorage.removeItem('sonrisa-patient-v1'+suffix)
  } finally {
    location.replace(location.origin)
  }
}
