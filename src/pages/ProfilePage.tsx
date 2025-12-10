import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { 
  User, 
  Mail, 
  Briefcase, 
  Award, 
  TrendingUp,
  CheckCircle2,
  Star,
  MessageSquare,
  Smile,
  Meh,
  Target,
  Zap,
  Calendar,
  Users,
} from 'lucide-react';

// Radar Chart Component
function RadarChart({ skills }: { skills: { name: string; value: number }[] }) {
  const centerX = 150;
  const centerY = 150;
  const radius = 100;
  const levels = 5;
  const angleStep = (2 * Math.PI) / skills.length;

  // Generate polygon points for skill values
  const points = skills.map((skill, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (skill.value / 100) * radius;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  });

  const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

  // Generate grid lines
  const gridLines = [];
  for (let level = 1; level <= levels; level++) {
    const levelRadius = (level / levels) * radius;
    const levelPoints = skills.map((_, i) => {
      const angle = i * angleStep - Math.PI / 2;
      return {
        x: centerX + levelRadius * Math.cos(angle),
        y: centerY + levelRadius * Math.sin(angle),
      };
    });
    gridLines.push(levelPoints.map(p => `${p.x},${p.y}`).join(' '));
  }

  // Generate axis lines
  const axisLines = skills.map((_, i) => {
    const angle = i * angleStep - Math.PI / 2;
    return {
      x2: centerX + radius * Math.cos(angle),
      y2: centerY + radius * Math.sin(angle),
    };
  });

  // Label positions
  const labels = skills.map((skill, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const labelRadius = radius + 30;
    return {
      x: centerX + labelRadius * Math.cos(angle),
      y: centerY + labelRadius * Math.sin(angle),
      name: skill.name,
      value: skill.value,
    };
  });

  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-[300px] mx-auto">
      {/* Grid */}
      {gridLines.map((line, i) => (
        <polygon
          key={i}
          points={line}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
      ))}
      
      {/* Axis lines */}
      {axisLines.map((line, i) => (
        <line
          key={i}
          x1={centerX}
          y1={centerY}
          x2={line.x2}
          y2={line.y2}
          stroke="#E2E8F0"
          strokeWidth="1"
        />
      ))}
      
      {/* Data polygon */}
      <polygon
        points={polygonPoints}
        fill="rgba(99, 102, 241, 0.2)"
        stroke="#6366F1"
        strokeWidth="2"
      />
      
      {/* Data points */}
      {points.map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r="4"
          fill="#6366F1"
          stroke="white"
          strokeWidth="2"
        />
      ))}
      
      {/* Labels */}
      {labels.map((label, i) => (
        <text
          key={i}
          x={label.x}
          y={label.y}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-[10px] fill-slate-600 font-medium"
        >
          {label.name}
        </text>
      ))}
    </svg>
  );
}

// Circular Progress Component
function CircularProgress({ value, size = 120 }: { value: number; size?: number }) {
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-bold text-slate-900">{value}%</span>
        <span className="text-xs text-slate-500">Avance</span>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { currentUser, userStats, completedGigs } = useApp();
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  if (!currentUser) return null;

  // Calculate gigs by area for chart
  const gigsByArea = completedGigs.reduce((acc, gig) => {
    acc[gig.area] = (acc[gig.area] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const maxGigs = Math.max(...Object.values(gigsByArea), 1);

  // Skill radar data
  const skillRadarData = [
    { name: 'Excel', value: 90 },
    { name: 'Power BI', value: 75 },
    { name: 'Análisis', value: 85 },
    { name: 'SQL', value: 70 },
    { name: 'Presentación', value: 65 },
    { name: 'Gestión', value: 80 },
  ];

  const badges = [
    { name: 'Colaborador Estrella', icon: Star, color: 'bg-gradient-to-br from-amber-50 to-yellow-100 text-amber-700 border-amber-200' },
    { name: 'Multi-área', icon: TrendingUp, color: 'bg-gradient-to-br from-blue-50 to-cyan-100 text-blue-700 border-blue-200' },
    { name: '5 Gigs Completados', icon: CheckCircle2, color: 'bg-gradient-to-br from-emerald-50 to-green-100 text-emerald-700 border-emerald-200' },
    { name: 'Feedback Excelente', icon: Award, color: 'bg-gradient-to-br from-violet-50 to-purple-100 text-violet-700 border-violet-200' },
  ];

  // Mock feedback comments
  const feedbackComments = [
    {
      id: 1,
      leader: { name: 'Ana Torres', position: 'Jefa de Finanzas', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana' },
      gigTitle: 'Automatización de reportes financieros',
      rating: 5.0,
      date: '2024-01-20',
      comment: 'Luis mostró un excelente dominio de Excel y entregó el análisis antes del deadline. Su actitud colaborativa fue clave para el éxito del proyecto.',
    },
    {
      id: 2,
      leader: { name: 'Carlos Mendoza', position: 'Director de Data Analytics', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos' },
      gigTitle: 'Optimización de Dashboard de Ventas',
      rating: 4.8,
      date: '2024-01-15',
      comment: 'Excelente trabajo en la visualización de datos. Luis demostró gran capacidad analítica y proactividad para proponer mejoras adicionales.',
    },
    {
      id: 3,
      leader: { name: 'María González', position: 'Gerente de Operaciones', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria' },
      gigTitle: 'Análisis de Eficiencia Operativa',
      rating: 4.5,
      date: '2024-01-08',
      comment: 'Buen trabajo identificando cuellos de botella. Recomiendo seguir desarrollando habilidades de presentación ejecutiva.',
    },
  ];

  const areaColors: Record<string, string> = {
    'Tecnología': 'bg-blue-500',
    'Marketing': 'bg-pink-500',
    'Operaciones': 'bg-emerald-500',
    'Finanzas': 'bg-violet-500',
    'RRHH': 'bg-amber-500',
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Mi Perfil</h1>
          <p className="text-slate-500">Gestiona tu información y revisa tu desempeño</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card - Left Column */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Profile Card */}
            <Card className="card-premium overflow-hidden">
              <div className="h-24 bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700" />
              <CardContent className="p-6 -mt-12">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="w-24 h-24 ring-4 ring-white shadow-xl">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-violet-500 text-white">
                      {currentUser.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold text-slate-900 mt-4 mb-1">{currentUser.name}</h2>
                  <p className="text-slate-500 mb-3">{currentUser.position}</p>
                  <Badge className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 px-4 py-1">
                    {currentUser.level}
                  </Badge>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Mail className="w-4 h-4 text-slate-500" />
                    </div>
                    <span className="text-slate-600">{currentUser.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-slate-500" />
                    </div>
                    <span className="text-slate-600">{currentUser.area}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Mis Habilidades</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentUser.skills.map((skill) => (
                      <Badge 
                        key={skill} 
                        variant="secondary"
                        className="bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Badges Card */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Award className="w-5 h-5 text-violet-600" />
                  Logros y Badges
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-3">
                  {badges.map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <div
                        key={badge.name}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border ${badge.color} transition-all hover:scale-105`}
                      >
                        <Icon className="w-6 h-6" />
                        <span className="text-xs font-medium text-center">{badge.name}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Performance Dashboard */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Overview */}
            <Card className="card-premium bg-gradient-to-br from-violet-50 via-white to-blue-50">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Target className="w-5 h-5 text-violet-600" />
                  Desempeño y Crecimiento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Circular Progress */}
                  <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm">
                    <CircularProgress value={85} size={140} />
                    <p className="text-sm text-slate-500 mt-4 text-center">
                      Tareas completadas vs. asignadas en Gigs internos
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg kpi-icon-gradient-blue flex items-center justify-center">
                          <Briefcase className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{userStats.gigsInProgress}</p>
                      <p className="text-xs text-slate-500">En Curso</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg kpi-icon-gradient-green flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{userStats.gigsCompleted}</p>
                      <p className="text-xs text-slate-500">Completados</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg kpi-icon-gradient-purple flex items-center justify-center">
                          <Users className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{userStats.areasCollaborated}</p>
                      <p className="text-xs text-slate-500">Áreas</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg kpi-icon-gradient-yellow flex items-center justify-center">
                          <Star className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{userStats.averageFeedback.toFixed(1)}</p>
                      <p className="text-xs text-slate-500">Feedback</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills Radar & Gigs by Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Radar Chart */}
              <Card className="card-premium">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Zap className="w-5 h-5 text-violet-600" />
                    Mapa de Competencias
                  </CardTitle>
                  <p className="text-xs text-slate-500">Distribución de habilidades aplicadas en Gigs</p>
                </CardHeader>
                <CardContent>
                  <RadarChart skills={skillRadarData} />
                </CardContent>
              </Card>

              {/* Gigs by Area */}
              <Card className="card-premium">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    Gigs por Área
                  </CardTitle>
                  <p className="text-xs text-slate-500">Distribución de proyectos completados</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(gigsByArea).map(([area, count]) => (
                      <div key={area}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700">{area}</span>
                          <span className="text-sm font-bold text-slate-900">{count}</span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${areaColors[area] || 'bg-slate-500'} transition-all duration-500`}
                            style={{ width: `${(count / maxGigs) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Feedback Card */}
            <Card className="card-premium bg-gradient-to-br from-emerald-50 via-white to-teal-50">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  Feedback Recibido
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row items-center gap-8">
                  {/* Main Score */}
                  <div className="text-center">
                    <div className="text-6xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                      {userStats.averageFeedback.toFixed(1)}
                    </div>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-5 h-5 ${star <= Math.round(userStats.averageFeedback) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-sm text-slate-500 mt-2">Promedio general</p>
                  </div>

                  {/* Feedback Breakdown */}
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-emerald-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                          <Smile className="w-4 h-4 text-emerald-600" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">Positivo</span>
                      </div>
                      <p className="text-2xl font-bold text-emerald-600">80%</p>
                      <p className="text-xs text-slate-500">12 comentarios</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-amber-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                          <Meh className="w-4 h-4 text-amber-600" />
                        </div>
                        <span className="text-sm font-medium text-slate-700">Por mejorar</span>
                      </div>
                      <p className="text-2xl font-bold text-amber-600">20%</p>
                      <p className="text-xs text-slate-500">3 comentarios</p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => setShowFeedbackModal(true)}
                  className="w-full mt-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Ver comentarios detallados
                </Button>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Timeline de Gigs Completados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {completedGigs.map((gig, index) => (
                    <div key={gig.gigId} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        </div>
                        {index < completedGigs.length - 1 && (
                          <div className="w-0.5 flex-1 bg-gradient-to-b from-emerald-200 to-slate-100 mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-slate-900">{gig.gigTitle}</h4>
                            <Badge variant="secondary" className="mt-1 text-xs">
                              {gig.area}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            <span className="text-sm font-semibold text-amber-700">{gig.feedback}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-500">
                          Completado el {new Date(gig.completedAt).toLocaleDateString('es-ES', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      <Dialog open={showFeedbackModal} onOpenChange={setShowFeedbackModal}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              Comentarios de tus líderes
            </DialogTitle>
            <DialogDescription>
              Estos comentarios se generan después de que completas Gigs en distintas áreas.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {feedbackComments.map((feedback) => (
              <div 
                key={feedback.id} 
                className="bg-slate-50 rounded-2xl p-5 border border-slate-100"
              >
                <div className="flex items-start gap-4">
                  <Avatar className="w-12 h-12 ring-2 ring-white shadow-md">
                    <AvatarImage src={feedback.leader.avatar} />
                    <AvatarFallback>{feedback.leader.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-semibold text-slate-900">{feedback.leader.name}</h4>
                        <p className="text-xs text-slate-500">{feedback.leader.position}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-bold text-amber-700">{feedback.rating}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs mb-3">
                      {feedback.gigTitle}
                    </Badge>
                    <p className="text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-xl border border-slate-100">
                      "{feedback.comment}"
                    </p>
                    <p className="text-xs text-slate-400 mt-2">
                      {new Date(feedback.date).toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
