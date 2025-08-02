-- Create instructors table
CREATE TABLE instructors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  photo TEXT,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create photos table
CREATE TABLE photos (
  id SERIAL PRIMARY KEY,
  src TEXT NOT NULL,
  caption TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create achievements table
CREATE TABLE achievements (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  photo TEXT,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create content table for About Us and Contact info
CREATE TABLE content (
  id SERIAL PRIMARY KEY,
  page VARCHAR(50) NOT NULL UNIQUE,
  content JSONB NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default content
INSERT INTO content (page, content) VALUES 
('about-us', '{"story": "Your story here...", "mission": "Your mission here..."}'),
('contacts', '{"email": "info@kkai.com", "phone": "(555) 123-4567", "address": "123 Dojo Street", "hours": "Mon-Fri: 6-9 PM"}');

-- Insert sample data
INSERT INTO instructors (name, photo, description) VALUES 
('Sensei John Smith', '/placeholder.svg?height=300&width=300', '5th Dan Black Belt with over 20 years of experience.'),
('Sensei Maria Rodriguez', '/placeholder.svg?height=300&width=300', '4th Dan Black Belt and former national champion.');

INSERT INTO photos (src, caption) VALUES 
('/placeholder.svg?height=400&width=600', 'Students practicing kata during evening training session'),
('/placeholder.svg?height=400&width=600', 'Belt promotion ceremony - celebrating achievements');

INSERT INTO achievements (title, photo, description) VALUES 
('National Championship 2023', '/placeholder.svg?height=300&width=400', 'Our team won first place with 5 gold medals.'),
('International Seminar', '/placeholder.svg?height=300&width=400', 'Hosted seminar with renowned Kyokushin masters.');
