-- Tabela de academias (multi-tenant)
CREATE TABLE IF NOT EXISTS public.academies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  logo_url TEXT,
  address TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de perfis de usuários
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  academy_id UUID REFERENCES public.academies(id) ON DELETE SET NULL,
  full_name TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('owner', 'instructor', 'student')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de alunos
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID NOT NULL REFERENCES public.academies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  birth_date DATE,
  belt TEXT DEFAULT 'white' CHECK (belt IN ('white', 'blue', 'purple', 'brown', 'black')),
  stripes INTEGER DEFAULT 0 CHECK (stripes >= 0 AND stripes <= 4),
  belt_date DATE DEFAULT CURRENT_DATE,
  plan TEXT DEFAULT 'monthly' CHECK (plan IN ('monthly', 'quarterly', 'yearly')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de aulas
CREATE TABLE IF NOT EXISTS public.classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID NOT NULL REFERENCES public.academies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  class_type TEXT DEFAULT 'fundamentals' CHECK (class_type IN ('fundamentals', 'advanced', 'kids', 'no-gi', 'competition', 'open-mat')),
  instructor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_capacity INTEGER DEFAULT 30,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de check-ins (presença)
CREATE TABLE IF NOT EXISTS public.checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID NOT NULL REFERENCES public.academies(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  class_id UUID REFERENCES public.classes(id) ON DELETE SET NULL,
  checked_in_at TIMESTAMPTZ DEFAULT NOW(),
  checked_in_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Tabela de graduações
CREATE TABLE IF NOT EXISTS public.graduations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID NOT NULL REFERENCES public.academies(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  from_belt TEXT NOT NULL,
  from_stripes INTEGER NOT NULL,
  to_belt TEXT NOT NULL,
  to_stripes INTEGER NOT NULL,
  graduated_at DATE DEFAULT CURRENT_DATE,
  promoted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de pagamentos
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id UUID NOT NULL REFERENCES public.academies(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  due_date DATE NOT NULL,
  paid_date DATE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue', 'cancelled')),
  payment_method TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE public.academies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.graduations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for academies
CREATE POLICY "Users can view their own academy" ON public.academies
  FOR SELECT USING (owner_id = auth.uid());
CREATE POLICY "Users can insert their own academy" ON public.academies
  FOR INSERT WITH CHECK (owner_id = auth.uid());
CREATE POLICY "Users can update their own academy" ON public.academies
  FOR UPDATE USING (owner_id = auth.uid());

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (id = auth.uid());
CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (id = auth.uid());

-- RLS Policies for students (based on academy membership)
CREATE POLICY "Academy members can view students" ON public.students
  FOR SELECT USING (
    academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid()
    ) OR academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );
CREATE POLICY "Academy owners/instructors can insert students" ON public.students
  FOR INSERT WITH CHECK (
    academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    ) OR academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid() AND role IN ('owner', 'instructor')
    )
  );
CREATE POLICY "Academy owners/instructors can update students" ON public.students
  FOR UPDATE USING (
    academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    ) OR academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid() AND role IN ('owner', 'instructor')
    )
  );
CREATE POLICY "Academy owners can delete students" ON public.students
  FOR DELETE USING (
    academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );

-- RLS Policies for classes
CREATE POLICY "Academy members can view classes" ON public.classes
  FOR SELECT USING (
    academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid()
    ) OR academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );
CREATE POLICY "Academy owners/instructors can manage classes" ON public.classes
  FOR ALL USING (
    academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    ) OR academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid() AND role IN ('owner', 'instructor')
    )
  );

-- RLS Policies for checkins
CREATE POLICY "Academy members can view checkins" ON public.checkins
  FOR SELECT USING (
    academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid()
    ) OR academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );
CREATE POLICY "Academy members can insert checkins" ON public.checkins
  FOR INSERT WITH CHECK (
    academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid()
    ) OR academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );

-- RLS Policies for graduations
CREATE POLICY "Academy members can view graduations" ON public.graduations
  FOR SELECT USING (
    academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid()
    ) OR academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );
CREATE POLICY "Academy owners/instructors can manage graduations" ON public.graduations
  FOR ALL USING (
    academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    ) OR academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid() AND role IN ('owner', 'instructor')
    )
  );

-- RLS Policies for payments
CREATE POLICY "Academy members can view payments" ON public.payments
  FOR SELECT USING (
    academy_id IN (
      SELECT academy_id FROM public.profiles WHERE id = auth.uid()
    ) OR academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );
CREATE POLICY "Academy owners can manage payments" ON public.payments
  FOR ALL USING (
    academy_id IN (
      SELECT id FROM public.academies WHERE owner_id = auth.uid()
    )
  );

-- Trigger para criar perfil automaticamente ao criar usuário
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NEW.email)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_students_academy ON public.students(academy_id);
CREATE INDEX IF NOT EXISTS idx_students_belt ON public.students(belt);
CREATE INDEX IF NOT EXISTS idx_classes_academy ON public.classes(academy_id);
CREATE INDEX IF NOT EXISTS idx_checkins_student ON public.checkins(student_id);
CREATE INDEX IF NOT EXISTS idx_checkins_date ON public.checkins(checked_in_at);
CREATE INDEX IF NOT EXISTS idx_payments_student ON public.payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);
