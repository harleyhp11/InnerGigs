import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import MainLayout from '@/components/layout/MainLayout';
import GigCard from '@/components/gigs/GigCard';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { calculateMatchPercentage } from '@/data/mockData';
import { Briefcase, CheckCircle2, Users, Star, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';

export default function DashboardPage() {
  const { currentUser, gigs, userStats } = useApp();
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  if (!currentUser) return null;

  // Get recommended gigs (top 6 by match percentage)
  const recommendedGigs = gigs
    .map(gig => ({
      ...gig,
      matchPercentage: calculateMatchPercentage(currentUser.skills, gig.requiredSkills),
    }))
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 6);

  // Filter by area if selected
  const filteredGigs = selectedArea
    ? recommendedGigs.filter(gig => gig.area === selectedArea)
    : recommendedGigs;

  const areas = Array.from(new Set(gigs.map(gig => gig.area)));

  const kpiCards = [
    {
      icon: Briefcase,
      label: 'Gigs en curso',
      value: userStats.gigsInProgress,
      gradient: 'kpi-icon-gradient-blue',
      bgColor: 'bg-blue-50/50',
      borderColor: 'border-blue-100',
      textColor: 'text-blue-600',
    },
    {
      icon: CheckCircle2,
      label: 'Gigs completados',
      value: userStats.gigsCompleted,
      gradient: 'kpi-icon-gradient-green',
      bgColor: 'bg-emerald-50/50',
      borderColor: 'border-emerald-100',
      textColor: 'text-emerald-600',
    },
    {
      icon: Users,
      label: 'Áreas colaboradas',
      value: userStats.areasCollaborated,
      gradient: 'kpi-icon-gradient-purple',
      bgColor: 'bg-violet-50/50',
      borderColor: 'border-violet-100',
      textColor: 'text-violet-600',
    },
    {
      icon: Star,
      label: 'Feedback promedio',
      value: userStats.averageFeedback.toFixed(1),
      gradient: 'kpi-icon-gradient-yellow',
      bgColor: 'bg-amber-50/50',
      borderColor: 'border-amber-100',
      textColor: 'text-amber-600',
    },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Section with Gradient Background */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 p-8 text-white">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-blue-200" />
              <span className="text-sm font-medium text-blue-200">Bienvenido de vuelta</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">
              Hola, {currentUser.name.split(' ')[0]} 👋
            </h1>
            <p className="text-blue-100 text-lg max-w-xl">
              Descubre nuevas oportunidades para crecer y colaborar con equipos de toda la organización.
            </p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card 
                key={kpi.label} 
                className={`card-premium border ${kpi.borderColor} ${kpi.bgColor} overflow-hidden`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${kpi.gradient} shadow-lg`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${kpi.textColor} bg-white/80 px-2 py-1 rounded-full`}>
                      <TrendingUp className="w-3 h-3" />
                      +12%
                    </div>
                  </div>
                  <p className="text-4xl font-bold text-slate-900 mb-1">{kpi.value}</p>
                  <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recommended Gigs Section */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Gigs Recomendados</h2>
              <p className="text-slate-500">Basados en tus habilidades y experiencia</p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/gigs'}
              className="rounded-full px-6 border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
            >
              Ver todos
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Area Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              className={`chip-filter ${selectedArea === null ? 'chip-filter-active' : 'chip-filter-inactive'}`}
              onClick={() => setSelectedArea(null)}
            >
              Todas las áreas
            </button>
            {areas.map((area) => (
              <button
                key={area}
                className={`chip-filter ${selectedArea === area ? 'chip-filter-active' : 'chip-filter-inactive'}`}
                onClick={() => setSelectedArea(area)}
              >
                {area}
              </button>
            ))}
          </div>

          {/* Gigs Grid */}
          {filteredGigs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredGigs.map((gig) => (
                <GigCard key={gig.id} gig={gig} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-50 rounded-2xl">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No hay gigs en esta área</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                Intenta seleccionar otra área o ver todos los gigs disponibles
              </p>
              <Button 
                onClick={() => setSelectedArea(null)}
                className="rounded-full px-6"
              >
                Ver todos los gigs
              </Button>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
