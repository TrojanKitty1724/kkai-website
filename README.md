# KKAI - Kyokushin Karate Academy India

A modern, production-ready website for Kyokushin Karate Academy India built with Next.js, Supabase, and TypeScript.

## 🚀 Features

### ✅ **Production-Ready**
- Real database integration with Supabase
- Secure authentication with JWT tokens
- File upload to cloud storage
- Working contact form with email notifications
- SEO optimization with meta tags and sitemaps
- Performance optimization and caching
- Security headers and rate limiting
- Error tracking and monitoring
- Responsive design for all devices

### 🎯 **Core Functionality**
- **Admin Panel**: Full CRUD operations for all content
- **Instructors Management**: Add, edit, delete instructor profiles
- **Photo Gallery**: Upload and manage dojo photos
- **Achievements**: Showcase awards and accomplishments
- **Contact Form**: Working form with email notifications
- **Content Management**: Edit About Us and contact information
- **Logo Management**: Upload and change website logo
- **Password Management**: Secure password updates

### 🔒 **Security Features**
- Row Level Security (RLS) policies
- Rate limiting on API endpoints
- Input validation and sanitization
- CSRF protection
- Security headers (CSP, XSS protection, etc.)
- Secure file uploads

### 📈 **SEO & Performance**
- Automatic sitemap generation
- Meta tags and Open Graph
- Structured data (JSON-LD)
- Image optimization
- Caching strategies
- Google Analytics integration

## 🛠️ **Tech Stack**

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Email**: Resend (free tier)
- **Deployment**: Vercel (free tier)
- **Analytics**: Google Analytics (free)

## 💰 **100% Free Deployment**

- **Supabase Free Tier**: 500MB database, 1GB storage, 50MB file uploads
- **Vercel Free Tier**: 100GB bandwidth, unlimited deployments
- **Resend Free Tier**: 3,000 emails/month
- **Google Analytics**: Free forever

## 🚀 **Quick Setup**

### 1. **Create Supabase Project**
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key
3. Run the SQL in `scripts/production-setup.sql` in the SQL editor

### 2. **Environment Variables**
\`\`\`bash
cp .env.example .env.local
\`\`\`
Fill in your Supabase credentials and other optional services.

### 3. **Install Dependencies**
\`\`\`bash
npm install
\`\`\`

### 4. **Run Development Server**
\`\`\`bash
npm run dev
\`\`\`

### 5. **Create Admin User**
1. Go to your Supabase dashboard
2. Navigate to Authentication → Users
3. Click "Add user" and create your admin account
4. Use these credentials to login at `/admin`

### 6. **Deploy to Vercel**
1. Push your code to GitHub
2. Connect your repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 📧 **Email Setup (Optional)**

For working contact forms:
1. Sign up for [Resend](https://resend.com) (free)
2. Get your API key
3. Add `RESEND_API_KEY` and `ADMIN_EMAIL` to environment variables

## 📊 **Analytics Setup (Optional)**

For Google Analytics:
1. Create a GA4 property
2. Get your measurement ID
3. Add `NEXT_PUBLIC_GA_ID` to environment variables

## 🔧 **Available Scripts**

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

## 📁 **Project Structure**

\`\`\`
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── admin/             # Admin panel
│   └── [pages]/           # Public pages
├── components/            # React components
│   ├── admin/             # Admin components
│   └── ui/                # UI components
├── lib/                   # Utility functions
├── scripts/               # Database scripts
└── public/                # Static assets
\`\`\`

## 🛡️ **Security Best Practices**

- All user inputs are validated and sanitized
- Rate limiting on API endpoints
- Secure headers implemented
- Row Level Security on database
- File upload restrictions
- HTTPS enforced in production

## 📱 **Mobile Responsive**

Fully responsive design that works perfectly on:
- Desktop computers
- Tablets
- Mobile phones
- All screen sizes

## 🎨 **Customization**

Easy to customize:
- Colors and branding via Tailwind CSS
- Logo upload through admin panel
- Content management through admin interface
- Add new pages by creating files in `app/`

## 🆘 **Support**

For issues or questions:
1. Check the documentation
2. Review the code comments
3. Check Supabase and Vercel documentation
4. Create an issue on GitHub

## 📄 **License**

This project is open source and available under the MIT License.

---

**Built with ❤️ for Kyokushin Karate Academy India** 🥋
