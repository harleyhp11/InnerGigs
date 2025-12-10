import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Users, TrendingUp, X, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register } = useApp();
  const { toast } = useToast();

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register state
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    area: '',
    position: '',
    level: 'Junior' as const,
    skills: [] as string[],
  });
  const [skillInput, setSkillInput] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(loginEmail, loginPassword)) {
      toast({
        title: '¡Bienvenido!',
        description: 'Has iniciado sesión correctamente.',
      });
      navigate('/dashboard');
    } else {
      toast({
        title: 'Error',
        description: 'Credenciales inválidas. Intenta con: luis.ramirez@company.com',
        variant: 'destructive',
      });
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerData.name || !registerData.email || !registerData.area || registerData.skills.length === 0) {
      toast({
        title: 'Error',
        description: 'Por favor completa todos los campos requeridos.',
        variant: 'destructive',
      });
      return;
    }
    register(registerData);
    toast({
      title: '¡Cuenta creada!',
      description: 'Tu cuenta ha sido creada exitosamente.',
    });
    navigate('/dashboard');
  };

  const addSkill = () => {
    if (skillInput.trim() && !registerData.skills.includes(skillInput.trim())) {
      setRegisterData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()],
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setRegisterData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill),
    }));
  };

  const features = [
    { icon: Users, title: 'Colaboración Cross-Funcional', desc: 'Trabaja con equipos de diferentes áreas' },
    { icon: TrendingUp, title: 'Desarrollo de Habilidades', desc: 'Aprende nuevas tecnologías en proyectos reales' },
    { icon: CheckCircle2, title: 'Reconocimiento', desc: 'Obtén badges y feedback de tus líderes' },
  ];

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Left Side - Premium Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-violet-800 p-12 flex-col justify-between text-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/30">
              <Briefcase className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">InnerGigs</h1>
              <p className="text-blue-200 text-sm">Marketplace de Talento</p>
            </div>
          </div>
          
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-blue-200" />
              <span className="text-sm font-medium text-blue-200 uppercase tracking-wider">Plataforma Interna</span>
            </div>
            <h2 className="text-4xl font-bold mb-4 leading-tight">
              Oportunidades reales,<br />dentro de tu empresa.
            </h2>
            <p className="text-blue-100 text-lg leading-relaxed max-w-md">
              Conecta con proyectos internos, desarrolla nuevas habilidades y colabora con equipos de toda la organización.
            </p>
          </div>

          <div className="space-y-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-blue-100 text-sm">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" 
              alt="Team collaboration" 
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-sm font-medium">+500 colaboradores activos</p>
              <p className="text-xs text-blue-200">Conectando talento en toda la organización</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Forms */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">InnerGigs</h1>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 h-12 p-1 bg-slate-100 rounded-xl">
              <TabsTrigger 
                value="login" 
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-medium"
              >
                Iniciar Sesión
              </TabsTrigger>
              <TabsTrigger 
                value="register"
                className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm font-medium"
              >
                Registrarse
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <Card className="card-premium border-slate-200/60">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl">Bienvenido de vuelta</CardTitle>
                  <CardDescription>Ingresa tus credenciales para continuar</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700">Email corporativo</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu.nombre@company.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                        className="h-11 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium text-slate-700">Contraseña</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                        className="h-11 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium shadow-lg shadow-blue-600/25"
                    >
                      Iniciar Sesión
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-sm text-blue-700 text-center">
                        <span className="font-medium">Demo:</span> luis.ramirez@company.com
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="register">
              <Card className="card-premium border-slate-200/60">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl">Crear cuenta</CardTitle>
                  <CardDescription>Completa tus datos para comenzar</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-slate-700">Nombre completo</Label>
                      <Input
                        id="name"
                        placeholder="Juan Pérez"
                        value={registerData.name}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, name: e.target.value }))}
                        required
                        className="h-11 rounded-xl border-slate-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="register-email" className="text-sm font-medium text-slate-700">Email corporativo</Label>
                      <Input
                        id="register-email"
                        type="email"
                        placeholder="juan.perez@company.com"
                        value={registerData.email}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="h-11 rounded-xl border-slate-200"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="area" className="text-sm font-medium text-slate-700">Área</Label>
                        <Select
                          value={registerData.area}
                          onValueChange={(value) => setRegisterData(prev => ({ ...prev, area: value }))}
                        >
                          <SelectTrigger className="h-11 rounded-xl border-slate-200">
                            <SelectValue placeholder="Selecciona" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Tecnología">Tecnología</SelectItem>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Finanzas">Finanzas</SelectItem>
                            <SelectItem value="Operaciones">Operaciones</SelectItem>
                            <SelectItem value="Recursos Humanos">Recursos Humanos</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="level" className="text-sm font-medium text-slate-700">Nivel</Label>
                        <Select
                          value={registerData.level}
                          onValueChange={(value: any) => setRegisterData(prev => ({ ...prev, level: value }))}
                        >
                          <SelectTrigger className="h-11 rounded-xl border-slate-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Junior">Junior</SelectItem>
                            <SelectItem value="Semi-Senior">Semi-Senior</SelectItem>
                            <SelectItem value="Senior">Senior</SelectItem>
                            <SelectItem value="Jefe">Jefe</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="position" className="text-sm font-medium text-slate-700">Cargo</Label>
                      <Input
                        id="position"
                        placeholder="Analista de Datos"
                        value={registerData.position}
                        onChange={(e) => setRegisterData(prev => ({ ...prev, position: e.target.value }))}
                        required
                        className="h-11 rounded-xl border-slate-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="skills" className="text-sm font-medium text-slate-700">Habilidades</Label>
                      <div className="flex gap-2">
                        <Input
                          id="skills"
                          placeholder="Ej: Excel, Python"
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                          className="h-11 rounded-xl border-slate-200"
                        />
                        <Button 
                          type="button" 
                          onClick={addSkill} 
                          variant="outline"
                          className="h-11 rounded-xl border-slate-200 hover:bg-slate-50"
                        >
                          Agregar
                        </Button>
                      </div>
                      {registerData.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {registerData.skills.map((skill) => (
                            <Badge 
                              key={skill} 
                              className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 gap-1 px-3 py-1"
                            >
                              {skill}
                              <X
                                className="w-3 h-3 cursor-pointer hover:text-blue-900"
                                onClick={() => removeSkill(skill)}
                              />
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium shadow-lg shadow-blue-600/25 mt-2"
                    >
                      Crear Cuenta
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
