-- Enable Row Level Security
ALTER TABLE instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can read instructors" ON instructors FOR SELECT USING (true);
CREATE POLICY "Public can read photos" ON photos FOR SELECT USING (true);
CREATE POLICY "Public can read achievements" ON achievements FOR SELECT USING (true);
CREATE POLICY "Public can read content" ON content FOR SELECT USING (true);

-- Create policies for authenticated admin access
CREATE POLICY "Authenticated users can manage instructors" ON instructors 
FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage photos" ON photos 
FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage achievements" ON achievements 
FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can manage content" ON content 
FOR ALL USING (auth.role() = 'authenticated');

-- Create storage bucket for images
INSERT INTO storage.buckets (id, name, public) VALUES ('images', 'images', true);

-- Create storage policies
CREATE POLICY "Public can view images" ON storage.objects FOR SELECT USING (bucket_id = 'images');
CREATE POLICY "Authenticated users can upload images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can update images" ON storage.objects FOR UPDATE USING (bucket_id = 'images' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can delete images" ON storage.objects FOR DELETE USING (bucket_id = 'images' AND auth.role() = 'authenticated');
