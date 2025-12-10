import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import MainLayout from '@/components/layout/MainLayout';
import GigCard from '@/components/gigs/GigCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, X, Briefcase, Sparkles } from 'lucide-react';

export default function AllGigsPage() {
  const { gigs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    department: '',
    modality: '',
    duration: '',
    level: '',
    area: '',
  });

  const areas = Array.from(new Set(gigs.map(g => g.area)));
  const departments = Array.from(new Set(gigs.map(g => g.department)));
  const modalities = Array.from(new Set(gigs.map(g => g.modality)));

  const filteredGigs = gigs.filter(gig => {
    const matchesSearch = 
      gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gig.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gig.requiredSkills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesDepartment = !filters.department || gig.department === filters.department;
    const matchesModality = !filters.modality || gig.modality === filters.modality;
    const matchesLevel = !filters.level || gig.level === filters.level;
    const matchesArea = !filters.area || gig.area === filters.area;

    return matchesSearch && matchesDepartment && matchesModality && matchesLevel && matchesArea;
  });

  const clearFilters = () => {
    setFilters({
      department: '',
      modality: '',
      duration: '',
      level: '',
      area: '',
    });
    setSearchTerm('');
  };

  const hasActiveFilters = Object.values(filters).some(v => v) || searchTerm;
  const activeFilterCount = Object.values(filters).filter(v => v).length + (searchTerm ? 1 : 0);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">Explorar</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Todos los Gigs</h1>
            <p className="text-slate-500">
              Explora {gigs.length} oportunidades disponibles
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-xl">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">{gigs.length} Gigs</span>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="card-premium p-6">
          <div className="space-y-5">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Buscar por título, descripción o habilidades..."
                className="pl-12 h-12 rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 text-base"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filters Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                  <Filter className="w-4 h-4 text-slate-500" />
                </div>
                <span className="text-sm font-semibold text-slate-700">Filtros avanzados</span>
                {activeFilterCount > 0 && (
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                    {activeFilterCount} activo{activeFilterCount > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              {hasActiveFilters && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters} 
                  className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  <X className="w-4 h-4 mr-1" />
                  Limpiar filtros
                </Button>
              )}
            </div>

            {/* Filter Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Área</Label>
                <Select value={filters.area} onValueChange={(value) => setFilters(prev => ({ ...prev, area: value }))}>
                  <SelectTrigger className="h-11 rounded-xl border-slate-200">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todas</SelectItem>
                    {areas.map(area => (
                      <SelectItem key={area} value={area}>{area}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Departamento</Label>
                <Select value={filters.department} onValueChange={(value) => setFilters(prev => ({ ...prev, department: value }))}>
                  <SelectTrigger className="h-11 rounded-xl border-slate-200">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Modalidad</Label>
                <Select value={filters.modality} onValueChange={(value) => setFilters(prev => ({ ...prev, modality: value }))}>
                  <SelectTrigger className="h-11 rounded-xl border-slate-200">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todas</SelectItem>
                    {modalities.map(mod => (
                      <SelectItem key={mod} value={mod}>{mod}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Nivel</Label>
                <Select value={filters.level} onValueChange={(value) => setFilters(prev => ({ ...prev, level: value }))}>
                  <SelectTrigger className="h-11 rounded-xl border-slate-200">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos</SelectItem>
                    <SelectItem value="Junior">Junior</SelectItem>
                    <SelectItem value="Semi-Senior">Semi-Senior</SelectItem>
                    <SelectItem value="Senior">Senior</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Duración</Label>
                <Select value={filters.duration} onValueChange={(value) => setFilters(prev => ({ ...prev, duration: value }))}>
                  <SelectTrigger className="h-11 rounded-xl border-slate-200">
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todas</SelectItem>
                    <SelectItem value="short">Corta (1-4 semanas)</SelectItem>
                    <SelectItem value="medium">Media (5-8 semanas)</SelectItem>
                    <SelectItem value="long">Larga (9+ semanas)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </Card>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate-500">
              Mostrando <span className="font-semibold text-slate-700">{filteredGigs.length}</span> de {gigs.length} gigs
            </p>
          </div>

          {filteredGigs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredGigs.map((gig) => (
                <GigCard key={gig.id} gig={gig} />
              ))}
            </div>
          ) : (
            <Card className="card-premium p-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No se encontraron gigs</h3>
                <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                  Intenta ajustar tus filtros o términos de búsqueda
                </p>
                <Button 
                  onClick={clearFilters}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
                >
                  Limpiar filtros
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
