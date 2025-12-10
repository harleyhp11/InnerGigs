import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Trophy,
  Star,
  Zap,
  Gift,
  Target,
  TrendingUp,
  Award,
  Briefcase,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Home,
  UserCheck,
  Medal,
  BookOpen,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';

// Dummy data for InnerPoints
const userPointsData = {
  totalPoints: 245,
  currentLevel: 2,
  levelName: 'Contributor',
  nextLevel: 'Advanced',
  pointsToNextLevel: 55,
  pointsForNextLevel: 300,
  monthlyPoints: 85,
  monthlyChange: 40,
  newSkillsUsed: 2,
  gigsCompletedThisMonth: 3,
};

const rewards = [
  {
    id: 1,
    icon: GraduationCap,
    title: 'Curso premium de aprendizaje',
    description: 'Acceso a un curso certificado de tu elección',
    points: 200,
    gradient: 'from-blue-500 to-cyan-400',
    bgGradient: 'from-blue-50 to-cyan-50',
  },
  {
    id: 2,
    icon: Home,
    title: 'Día extra de home office',
    description: 'Un día adicional de trabajo remoto este mes',
    points: 150,
    gradient: 'from-emerald-500 to-teal-400',
    bgGradient: 'from-emerald-50 to-teal-50',
  },
  {
    id: 3,
    icon: UserCheck,
    title: 'Mentoría 1:1 con un líder',
    description: 'Sesión de 1 hora con un líder senior',
    points: 180,
    gradient: 'from-violet-500 to-purple-400',
    bgGradient: 'from-violet-50 to-purple-50',
  },
  {
    id: 4,
    icon: Medal,
    title: 'Badge Talent Hero',
    description: 'Reconocimiento especial en tu perfil',
    points: 280,
    gradient: 'from-amber-500 to-orange-400',
    bgGradient: 'from-amber-50 to-orange-50',
  },
  {
    id: 5,
    icon: BookOpen,
    title: 'Suscripción a plataforma',
    description: '3 meses de acceso a LinkedIn Learning',
    points: 350,
    gradient: 'from-rose-500 to-pink-400',
    bgGradient: 'from-rose-50 to-pink-50',
  },
  {
    id: 6,
    icon: Gift,
    title: 'Gift card de bienestar',
    description: 'Tarjeta de regalo para actividades wellness',
    points: 400,
    gradient: 'from-indigo-500 to-blue-400',
    bgGradient: 'from-indigo-50 to-blue-50',
  },
];

const howToEarn = [
  {
    icon: Briefcase,
    title: 'Completar un Gig',
    description: '+10 / +25 / +40 puntos según el impacto del Gig',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    icon: Sparkles,
    title: 'Usar una habilidad nueva',
    description: '+15 puntos la primera vez que aplicas una skill en un Gig',
    color: 'text-violet-600',
    bgColor: 'bg-violet-100',
  },
  {
    icon: Users,
    title: 'Colaborar con otra área',
    description: '+10 puntos por Gig inter-áreas',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
  },
  {
    icon: Star,
    title: 'Feedback positivo',
    description: '+5 a +10 puntos por evaluaciones de 4–5 estrellas',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
  },
  {
    icon: Zap,
    title: 'Terminar antes del deadline',
    description: '+10 puntos por finalizar un Gig antes de la fecha prevista',
    color: 'text-rose-600',
    bgColor: 'bg-rose-100',
  },
];

const recentActivity = [
  {
    points: 25,
    description: "Completaste el Gig 'Optimización de Dashboard de Ventas'",
    time: 'hace 2 días',
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
  },
  {
    points: 10,
    description: "Feedback 5 estrellas en 'Análisis de Eficiencia Operativa'",
    time: 'hace 3 días',
    icon: Star,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
  },
  {
    points: 15,
    description: "Usaste por primera vez la habilidad 'Análisis de datos'",
    time: 'hace 1 semana',
    icon: Sparkles,
    color: 'text-violet-600',
    bgColor: 'bg-violet-100',
  },
  {
    points: 10,
    description: 'Colaboraste con el área de Finanzas',
    time: 'hace 1 semana',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
];

const ranking = [
  { position: 1, name: 'María López', area: 'Marketing', points: 380, avatar: '' },
  { position: 2, name: 'Carlos Mendoza', area: 'Tecnología', points: 325, avatar: '' },
  { position: 3, name: 'Ana Torres', area: 'Finanzas', points: 290, avatar: '' },
  { position: 4, name: 'Luis Ramírez', area: 'Operaciones', points: 245, avatar: '', isCurrentUser: true },
  { position: 5, name: 'Pedro García', area: 'RRHH', points: 210, avatar: '' },
];

const milestones = [
  {
    icon: Target,
    title: 'Subir a Advanced',
    description: 'Te faltan 55 puntos',
    progress: 82,
  },
  {
    icon: Award,
    title: 'Badge Colaborador Multi-área',
    description: 'Completa 2 Gigs más en otra área',
    progress: 60,
  },
  {
    icon: GraduationCap,
    title: 'Primer curso premium',
    description: 'Canjea con 200 puntos',
    progress: 100,
  },
];

export default function InnerPointsPage() {
  const { currentUser, userStats } = useApp();
  const [showAllRewards, setShowAllRewards] = useState(false);

  if (!currentUser) return null;

  const displayedRewards = showAllRewards ? rewards : rewards.slice(0, 4);
  const progressPercentage = (userPointsData.totalPoints / userPointsData.pointsForNextLevel) * 100;

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-violet-600 to-purple-700 p-8 text-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gradient-to-r from-violet-500/20 to-transparent rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-5 h-5 text-amber-300" />
                <span className="text-sm font-medium text-blue-200 uppercase tracking-wider">Sistema de recompensas</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-3 flex items-center gap-3">
                InnerPoints <Star className="w-10 h-10 text-amber-300 fill-amber-300" />
              </h1>
              <p className="text-blue-100 text-lg max-w-xl leading-relaxed">
                Gana puntos por impactar, colaborar y aprender dentro de tu organización.
              </p>
              <Button 
                variant="secondary" 
                className="mt-6 rounded-full px-6 bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-105"
              >
                Ver cómo ganar puntos
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            {/* Points Summary Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 min-w-[200px]">
              <p className="text-sm text-blue-200 font-medium mb-1">Tus InnerPoints</p>
              <p className="text-5xl font-bold text-white mb-1">{userPointsData.totalPoints}</p>
              <p className="text-sm text-blue-200">Puntos acumulados</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Current Level Card */}
            <Card className="card-premium overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-slate-900">Tu nivel actual</CardTitle>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <Badge className="bg-gradient-to-r from-violet-500 to-purple-500 text-white border-0 px-3 py-1 text-sm font-semibold">
                    Nivel {userPointsData.currentLevel} · {userPointsData.levelName}
                  </Badge>
                  <p className="text-slate-600 mt-3 text-sm">
                    Estás a <span className="font-semibold text-violet-600">{userPointsData.pointsToNextLevel} puntos</span> de subir a '{userPointsData.nextLevel}'.
                  </p>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Progreso</span>
                    <span className="font-semibold text-slate-700">{userPointsData.totalPoints} / {userPointsData.pointsForNextLevel} pts</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
                
                {/* Mini KPIs */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-slate-900">{userStats.gigsCompleted}</p>
                    <p className="text-xs text-slate-500">Gigs completados</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-slate-900">{userStats.areasCollaborated}</p>
                    <p className="text-xs text-slate-500">Áreas colaboradas</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-slate-900">{userStats.averageFeedback.toFixed(1)} ★</p>
                    <p className="text-xs text-slate-500">Feedback prom.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How to Earn Points */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" />
                  ¿Cómo ganas InnerPoints?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {howToEarn.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-all duration-200 group cursor-default"
                    >
                      <div className={`w-10 h-10 rounded-xl ${item.bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                        <Icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{item.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-500" />
                  Tu actividad reciente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200" />
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => {
                      const Icon = activity.icon;
                      return (
                        <div key={index} className="flex items-start gap-4 relative">
                          <div className={`w-10 h-10 rounded-full ${activity.bgColor} flex items-center justify-center flex-shrink-0 z-10 ring-4 ring-white`}>
                            <Icon className={`w-5 h-5 ${activity.color}`} />
                          </div>
                          <div className="flex-1 pt-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-emerald-600">+{activity.points} pts</span>
                              <span className="text-xs text-slate-400">·</span>
                              <span className="text-xs text-slate-400">{activity.time}</span>
                            </div>
                            <p className="text-sm text-slate-600 mt-0.5">{activity.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Rewards Section */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <Gift className="w-5 h-5 text-rose-500" />
                    Recompensas disponibles
                  </CardTitle>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-full"
                    onClick={() => setShowAllRewards(!showAllRewards)}
                  >
                    {showAllRewards ? 'Ver menos' : 'Ver todas'}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {displayedRewards.map((reward) => {
                    const Icon = reward.icon;
                    const canRedeem = userPointsData.totalPoints >= reward.points;
                    const pointsNeeded = reward.points - userPointsData.totalPoints;
                    
                    return (
                      <div 
                        key={reward.id}
                        className={`group relative rounded-2xl p-5 border border-slate-200/60 bg-gradient-to-br ${reward.bgGradient} hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden`}
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/40 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reward.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        
                        <h3 className="font-semibold text-slate-900 mb-1">{reward.title}</h3>
                        <p className="text-sm text-slate-500 mb-4">{reward.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="bg-white/80 text-slate-700 font-semibold">
                            {reward.points} pts
                          </Badge>
                          
                          {canRedeem ? (
                            <Button size="sm" className="rounded-full px-4 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-md hover:shadow-lg transition-all">
                              Canjear
                            </Button>
                          ) : (
                            <Button size="sm" variant="outline" disabled className="rounded-full px-4 text-slate-400 border-slate-200">
                              Te faltan {pointsNeeded} pts
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Ranking Section */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  Ranking de colaboradores (mes actual)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {ranking.map((user, index) => (
                    <div 
                      key={index}
                      className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
                        user.isCurrentUser 
                          ? 'bg-gradient-to-r from-blue-50 to-violet-50 border border-blue-200 ring-2 ring-blue-100' 
                          : 'bg-slate-50/50 hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        user.position === 1 ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-white' :
                        user.position === 2 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-white' :
                        user.position === 3 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white' :
                        'bg-slate-200 text-slate-600'
                      }`}>
                        #{user.position}
                      </div>
                      
                      <Avatar className="w-10 h-10 ring-2 ring-white">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className={`font-semibold ${user.isCurrentUser ? 'bg-gradient-to-br from-blue-500 to-violet-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <p className={`font-medium ${user.isCurrentUser ? 'text-blue-700' : 'text-slate-900'}`}>
                          {user.name} {user.isCurrentUser && <span className="text-xs text-blue-500">(Tú)</span>}
                        </p>
                        <p className="text-xs text-slate-500">{user.area}</p>
                      </div>
                      
                      <div className="text-right">
                        <p className={`font-bold ${user.isCurrentUser ? 'text-blue-600' : 'text-slate-900'}`}>{user.points}</p>
                        <p className="text-xs text-slate-400">puntos</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Milestones & Insights Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Milestones */}
              <Card className="card-premium">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <Target className="w-5 h-5 text-emerald-500" />
                    Próximos hitos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {milestones.map((milestone, index) => {
                    const Icon = milestone.icon;
                    return (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <Icon className="w-4 h-4 text-emerald-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">{milestone.title}</p>
                            <p className="text-xs text-slate-500">{milestone.description}</p>
                          </div>
                        </div>
                        <Progress value={milestone.progress} className="h-2" />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Monthly Insights */}
              <Card className="card-premium">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    Tu progreso este mes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                    <span className="text-sm text-slate-600">InnerPoints ganados</span>
                    <span className="text-xl font-bold text-blue-600">{userPointsData.monthlyPoints}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl">
                    <span className="text-sm text-slate-600">vs. mes pasado</span>
                    <span className="text-xl font-bold text-emerald-600">+{userPointsData.monthlyChange}%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-violet-50 rounded-xl">
                    <span className="text-sm text-slate-600">Nuevas habilidades</span>
                    <span className="text-xl font-bold text-violet-600">{userPointsData.newSkillsUsed}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-amber-50 rounded-xl">
                    <span className="text-sm text-slate-600">Gigs completados</span>
                    <span className="text-xl font-bold text-amber-600">{userPointsData.gigsCompletedThisMonth}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
