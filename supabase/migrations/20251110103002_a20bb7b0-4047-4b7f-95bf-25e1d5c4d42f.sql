-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  eco_points INTEGER DEFAULT 0 NOT NULL,
  level TEXT DEFAULT 'bronze' NOT NULL,
  total_earnings NUMERIC(10,2) DEFAULT 0 NOT NULL,
  total_recycled_kg NUMERIC(10,2) DEFAULT 0 NOT NULL,
  carbon_saved_kg NUMERIC(10,2) DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create garbage_scans table
CREATE TABLE public.garbage_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  image_url TEXT,
  detected_type TEXT NOT NULL,
  weight_kg NUMERIC(10,2) NOT NULL,
  raw_value_inr NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'processed' NOT NULL,
  scan_date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create crafts table
CREATE TABLE public.crafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  scan_id UUID REFERENCES public.garbage_scans(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  material_type TEXT NOT NULL,
  difficulty TEXT DEFAULT 'medium' NOT NULL,
  time_hours NUMERIC(4,1) NOT NULL,
  raw_cost_inr NUMERIC(10,2) NOT NULL,
  craft_value_inr NUMERIC(10,2) NOT NULL,
  profit_inr NUMERIC(10,2) NOT NULL,
  image_url TEXT,
  steps JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create marketplace_listings table
CREATE TABLE public.marketplace_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  craft_id UUID REFERENCES public.crafts(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  price_inr NUMERIC(10,2) NOT NULL,
  image_url TEXT,
  type TEXT DEFAULT 'craft' NOT NULL,
  quantity TEXT,
  rating NUMERIC(2,1) DEFAULT 0,
  eco_points_reward INTEGER DEFAULT 0 NOT NULL,
  status TEXT DEFAULT 'active' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create achievements table
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  points INTEGER NOT NULL,
  requirement_type TEXT NOT NULL,
  requirement_value INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create user_achievements junction table
CREATE TABLE public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  achievement_id UUID REFERENCES public.achievements(id) ON DELETE CASCADE NOT NULL,
  unlocked_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, achievement_id)
);

-- Create rewards table
CREATE TABLE public.rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  points_required INTEGER NOT NULL,
  available BOOLEAN DEFAULT true NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create user_rewards table
CREATE TABLE public.user_rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  reward_id UUID REFERENCES public.rewards(id) ON DELETE CASCADE NOT NULL,
  redeemed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.garbage_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.crafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketplace_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_rewards ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view all profiles" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create RLS policies for garbage_scans
CREATE POLICY "Users can view own scans" ON public.garbage_scans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own scans" ON public.garbage_scans
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own scans" ON public.garbage_scans
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own scans" ON public.garbage_scans
  FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for crafts
CREATE POLICY "Users can view all crafts" ON public.crafts
  FOR SELECT USING (true);

CREATE POLICY "Users can insert own crafts" ON public.crafts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own crafts" ON public.crafts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own crafts" ON public.crafts
  FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for marketplace_listings
CREATE POLICY "Everyone can view active listings" ON public.marketplace_listings
  FOR SELECT USING (status = 'active');

CREATE POLICY "Users can insert own listings" ON public.marketplace_listings
  FOR INSERT WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Users can update own listings" ON public.marketplace_listings
  FOR UPDATE USING (auth.uid() = seller_id);

CREATE POLICY "Users can delete own listings" ON public.marketplace_listings
  FOR DELETE USING (auth.uid() = seller_id);

-- Create RLS policies for achievements (public read)
CREATE POLICY "Everyone can view achievements" ON public.achievements
  FOR SELECT USING (true);

-- Create RLS policies for user_achievements
CREATE POLICY "Users can view own achievements" ON public.user_achievements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements" ON public.user_achievements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for rewards (public read)
CREATE POLICY "Everyone can view rewards" ON public.rewards
  FOR SELECT USING (true);

-- Create RLS policies for user_rewards
CREATE POLICY "Users can view own rewards" ON public.user_rewards
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own rewards" ON public.user_rewards
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create trigger function for updating updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', NEW.email)
  );
  RETURN NEW;
END;
$$;

-- Create trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Insert default achievements
INSERT INTO public.achievements (title, description, icon, points, requirement_type, requirement_value) VALUES
  ('First Scan', 'Complete your first garbage scan', '🎯', 10, 'scans', 1),
  ('Creative Mind', 'Create your first craft', '🎨', 25, 'crafts', 1),
  ('First Sale', 'Sell your first item', '💰', 50, 'sales', 1),
  ('Eco Warrior', 'Recycle 50kg of waste', '🌟', 100, 'recycled_kg', 50),
  ('Community Star', 'Help 10 other users', '👥', 75, 'community', 10),
  ('Master Crafter', 'Create 20 different crafts', '🏆', 150, 'crafts', 20);

-- Insert default rewards
INSERT INTO public.rewards (name, description, points_required, available) VALUES
  ('Eco Tote Bag', 'Reusable tote bag made from recycled materials', 100, true),
  ('Plant Seeds Kit', 'Variety of plant seeds to grow at home', 150, true),
  ('₹50 Marketplace Credit', 'Use this credit for marketplace purchases', 200, true),
  ('Premium Craft Tools', 'High-quality tools for your crafting projects', 300, false),
  ('₹100 Gift Voucher', 'Redeemable at partner eco-stores', 500, false);