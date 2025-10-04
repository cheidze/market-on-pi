# Netlify Deployment Guide for Pi Image Marketplace

## Prerequisites
1. A Netlify account (free at https://netlify.com)
2. The `pi-image-marketplace-netlify.zip` file you've created

## Deployment Steps

### 1. Deploy to Netlify
1. Go to https://app.netlify.com/
2. Sign in to your Netlify account
3. Click "New site from Git" or "Add new site" > "Deploy manually"
4. Drag and drop the `pi-image-marketplace-netlify.zip` file to the deployment area
5. Netlify will automatically start the deployment process

### 2. Configure Environment Variables
After deployment, you'll need to configure the environment variables:
1. Go to your site settings in Netlify
2. Navigate to "Build & deploy" > "Environment"
3. Add the following environment variables:
   - `VITE_SUPABASE_URL` - Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` - Your Supabase anon key

### 3. Configure Pi Network Integration
To enable full Pi Network integration:
1. Register your app at https://developers.pi.network/
2. Update the Pi.init function in the frontend code with your Client ID
3. Ensure your Netlify domain matches the one registered with Pi Network:
   - https://01005031783.netlify.app

### 4. Set up Supabase
1. Create a Supabase account at https://supabase.com
2. Create a new project
3. Run the SQL migrations from the `supabase/migrations` directory in your Supabase SQL Editor
4. Create a storage bucket named "images" in the Supabase Storage section
5. Set up the required storage policies by running these commands in the Supabase SQL Editor:
   ```sql
   insert into storage.buckets (id, name, public) values ('images', 'images', true);
   create policy "Public Access" on storage.objects for select using ( bucket_id = 'images' );
   create policy "Users can upload images" on storage.objects for insert with check ( bucket_id = 'images' AND auth.role() = 'anon' );
   ```

### 5. Domain Validation
For Pi Network domain validation:
1. Create a file named `validation-key.txt` in the `public` directory
2. Add your validation key from the Pi Developer Portal to this file
3. The file will be automatically served at https://your-site.netlify.app/validation-key.txt

## Build Settings
The project includes a `netlify.toml` file with the following settings:
- Build command: `npm run build`
- Publish directory: `dist`
- Redirects: All routes redirect to `index.html` for SPA functionality

## Troubleshooting
1. If the site doesn't build, ensure all dependencies are correctly installed
2. If images don't load, verify Supabase storage is properly configured
3. If Pi Network integration doesn't work, check that your domain is correctly registered
4. For any issues with environment variables, ensure they are correctly set in Netlify settings

## Support
For additional help, refer to:
- Netlify documentation: https://docs.netlify.com/
- Supabase documentation: https://supabase.com/docs
- Pi Network developer documentation: https://developers.pi.network/