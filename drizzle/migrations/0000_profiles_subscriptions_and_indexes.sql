CREATE TABLE public.profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
REVOKE ALL ON public.profiles FROM anon;
CREATE POLICY profiles_select_own ON public.profiles FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY profiles_update_own ON public.profiles FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NULLIF(btrim(NEW.raw_user_meta_data ->> 'full_name'), ''), NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''), '')
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.handle_new_user_profile() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER on_auth_user_created_profile
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_profile();
INSERT INTO public.profiles (user_id, full_name)
SELECT u.id, COALESCE(NULLIF(btrim(u.raw_user_meta_data ->> 'full_name'), ''), NULLIF(split_part(COALESCE(u.email, ''), '@', 1), ''), '')
FROM auth.users AS u
ON CONFLICT (user_id) DO NOTHING;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.subscription_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  amount_inr integer NOT NULL,
  billing_interval text NOT NULL DEFAULT 'monthly',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT subscription_plans_interval_check CHECK (billing_interval = 'monthly'),
  CONSTRAINT subscription_plans_amount_check CHECK (amount_inr > 0)
);
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.subscription_plans TO anon, authenticated;
CREATE POLICY subscription_plans_read_active ON public.subscription_plans FOR SELECT TO anon, authenticated USING (is_active = true);
CREATE TRIGGER update_subscription_plans_updated_at BEFORE UPDATE ON public.subscription_plans
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.subscription_plans (code, name, amount_inr, billing_interval, features) VALUES
('starter', 'Starter', 999, 'monthly', '["Basic Billing & Invoicing", "Up to 50 Customers", "Email Reminders", "Basic Dashboard"]'::jsonb),
('pro', 'Pro', 3999, 'monthly', '["Full Billing + QR Payments", "Unlimited Customers", "AI Marketing Tools", "Advanced Analytics", "WhatsApp Integration"]'::jsonb),
('premium', 'Premium', 5999, 'monthly', '["Everything in Pro", "AI Calling System", "Custom Branding", "Priority Support", "API Access", "Multi-user Access"]'::jsonb);

CREATE TABLE public.razorpay_plan_bindings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id) ON DELETE RESTRICT,
  mode text NOT NULL,
  amount_paise integer NOT NULL,
  razorpay_plan_id text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT razorpay_plan_bindings_mode_check CHECK (mode IN ('test', 'live')),
  CONSTRAINT razorpay_plan_bindings_amount_check CHECK (amount_paise >= 100),
  CONSTRAINT razorpay_plan_bindings_price_unique UNIQUE (plan_id, mode, amount_paise)
);
ALTER TABLE public.razorpay_plan_bindings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.razorpay_plan_bindings FROM PUBLIC, anon, authenticated;
CREATE INDEX razorpay_plan_bindings_plan_id_idx ON public.razorpay_plan_bindings (plan_id);

CREATE TABLE public.user_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id) ON DELETE RESTRICT,
  plan_binding_id uuid NOT NULL REFERENCES public.razorpay_plan_bindings(id) ON DELETE RESTRICT,
  razorpay_subscription_id text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'created',
  current_end timestamptz,
  cancel_at_cycle_end boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT user_subscriptions_status_check CHECK (status IN ('created', 'authenticated', 'active', 'pending', 'halted', 'cancelled', 'completed', 'expired'))
);
ALTER TABLE public.user_subscriptions ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.user_subscriptions TO authenticated;
REVOKE ALL ON public.user_subscriptions FROM PUBLIC, anon;
CREATE POLICY user_subscriptions_read_own ON public.user_subscriptions FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE INDEX user_subscriptions_user_created_idx ON public.user_subscriptions (user_id, created_at DESC);
CREATE INDEX user_subscriptions_plan_id_idx ON public.user_subscriptions (plan_id);
CREATE UNIQUE INDEX user_subscriptions_one_current_per_user_idx ON public.user_subscriptions (user_id)
WHERE status IN ('created', 'authenticated', 'active', 'pending');
CREATE TRIGGER update_user_subscriptions_updated_at BEFORE UPDATE ON public.user_subscriptions
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX company_profiles_user_created_idx ON public.company_profiles (user_id, created_at DESC);
CREATE INDEX invoices_company_profile_id_idx ON public.invoices (company_profile_id);
CREATE INDEX invoices_user_created_idx ON public.invoices (user_id, created_at DESC);
CREATE INDEX order_items_product_id_idx ON public.order_items (product_id);
CREATE INDEX order_items_variation_id_idx ON public.order_items (variation_id);
CREATE INDEX product_images_product_id_idx ON public.product_images (product_id);
CREATE INDEX product_variations_product_id_idx ON public.product_variations (product_id);