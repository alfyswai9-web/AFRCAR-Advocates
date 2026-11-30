DROP POLICY "Public reads published posts or admins read all" ON public.blog_posts;
CREATE POLICY "Visitors read published posts" ON public.blog_posts FOR SELECT TO anon USING (status = 'published');
CREATE POLICY "Signed-in read published posts or admins read all" ON public.blog_posts FOR SELECT TO authenticated
  USING (status = 'published' OR (select public.has_role((select auth.uid()), 'admin')));