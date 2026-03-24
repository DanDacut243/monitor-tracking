'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

// Generic function to insert audit log
async function logAction(
  action: 'upload' | 'view' | 'edit' | 'delete',
  documentId: string | null = null,
  metadata: any = null
) {
  await supabase.from('audit_logs').insert([
    {
      action,
      document_id: documentId,
      metadata,
    },
  ])
}

// ------ DOCUMENTS ------

export async function createDocument(formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const file_path = formData.get('file_path') as string
  const type_id = formData.get('type_id') as string | null
  const client_id = formData.get('client_id') as string | null
  const amountStr = formData.get('amount') as string
  const yearStr = formData.get('year') as string

  const amount = amountStr ? parseFloat(amountStr) : null;
  const year = yearStr ? parseInt(yearStr, 10) : new Date().getFullYear();

  const { data, error } = await supabase
    .from('documents')
    .insert([
      {
        title,
        description,
        file_path: file_path || 'uploads/dummy.pdf', // Placeholder
        type_id,
        client_id,
        amount,
        year
      },
    ])
    .select()
    .single()

  if (error) throw new Error(error.message)

  await logAction('upload', data.id, { title })
  revalidatePath('/')
  revalidatePath('/documents')
  return data
}

export async function updateDocument(id: string, formData: FormData) {
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const client_id = formData.get('client_id') as string || null
  const type_id = formData.get('type_id') as string || null
  const amountStr = formData.get('amount') as string
  const yearStr = formData.get('year') as string
  const amount = amountStr ? parseFloat(amountStr) : null
  const year = yearStr ? parseInt(yearStr, 10) : null

  const { data, error } = await supabase
    .from('documents')
    .update({ title, description, client_id, type_id, amount, year, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)

  await logAction('edit', id, { fields_updated: ['title', 'description', 'client_id', 'type_id', 'amount', 'year'] })
  revalidatePath('/')
  revalidatePath('/documents')
  return data
}

export async function deleteDocument(id: string) {
  const { error } = await supabase
    .from('documents')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)

  await logAction('delete', id)
  revalidatePath('/')
  revalidatePath('/documents')
}

// ------ CLIENTS ------

export async function createClient(formData: FormData) {
  const name = formData.get('name') as string
  const contact_email = formData.get('contact_email') as string || null
  const contact_phone = formData.get('contact_phone') as string || null

  const { data, error } = await supabase
    .from('clients')
    .insert([{ name, contact_email, contact_phone }])
    .select()

  if (error) throw new Error(error.message)

  revalidatePath('/clients')
  revalidatePath('/documents')
  return data
}

export async function deleteClient(id: string) {
  const { error } = await supabase.from('clients').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/clients')
}

// ------ DOCUMENT TYPES ------

export async function createDocumentType(formData: FormData) {
  const name = formData.get('name') as string

  const { data, error } = await supabase
    .from('document_types')
    .insert([{ name }])
    .select()

  if (error) throw new Error(error.message)
  
  revalidatePath('/settings')
  revalidatePath('/documents')
  return data
}

export async function deleteDocumentType(id: string) {
  const { error } = await supabase.from('document_types').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/settings')
}
