-- Create public storage bucket for editor image uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'editor-uploads',
  'editor-uploads',
  true,
  5242880, -- 5MB
  array['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/avif']
)
on conflict (id) do nothing;

-- Allow authenticated users to upload to their own folder
create policy "Users can upload their own images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'editor-uploads'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Allow public read access
create policy "Public can read editor uploads"
  on storage.objects for select
  to public
  using (bucket_id = 'editor-uploads');

-- Allow users to delete their own uploads
create policy "Users can delete their own images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'editor-uploads'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
