import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Gig } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { calculateMatchPercentage } from '@/data/mockData';
import { Clock, MapPin, Sparkles, ArrowRight } from 'lucide-react';

interface GigCardProps {
  gig: Gig;
}

export default function GigCard({ gig }: GigCardProps) {
  const navigate = useNavigate();
  const { currentUser } = useApp();

  const matchPercentage = currentUser
    ? calculateMatchPercentage(currentUser.skills, gig.requiredSkills)
    : 0;

  const getMatchColor = (percentage: number) => {
    if (percentage >= 75) return 'from-emerald-500 to-green-500 text-white';
    if (percentage >= 50) return 'from-blue-500 to-cyan-500 text-white';
    return 'from-slate-400 to-slate-500 text-white';
  };

  return (
    <Card 
      className="card-premium overflow-hidden cursor-pointer group border-slate-200/60" 
      onClick={() => navigate(`/gigs/${gig.id}`)}
    >
      <CardContent className="p-0">
        {/* Top accent bar */}
        <div className={`h-1 bg-gradient-to-r ${
          gig.area === 'Tecnología' ? 'from-blue-500 to-cyan-500' :
          gig.area === 'Marketing' ? 'from-pink-500 to-rose-500' :
          gig.area === 'Finanzas' ? 'from-violet-500 to-purple-500' :
          gig.area === 'Operaciones' ? 'from-emerald-500 to-green-500' :
          'from-amber-500 to-orange-500'
        }`} />
        
        <div className="p-6">
          {/* Header with title and new badge */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                {gig.isNew && (
                  <Badge className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 text-[10px] px-2 py-0.5">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Nuevo
                  </Badge>
                )}
                <Badge variant="outline" className="text-[10px] border-slate-200 text-slate-500">
                  {gig.area}
                </Badge>
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                {gig.title}
              </h3>
            </div>
            
            {/* Match percentage circle */}
            {currentUser && matchPercentage > 0 && (
              <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${getMatchColor(matchPercentage)} flex flex-col items-center justify-center shadow-lg`}>
                <span className="text-lg font-bold">{matchPercentage}</span>
                <span className="text-[8px] font-medium opacity-90">MATCH</span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-slate-500 mb-4 line-clamp-2 leading-relaxed">
            {gig.description}
          </p>

          {/* Leader info */}
          <div className="flex items-center gap-3 mb-4 p-3 bg-slate-50 rounded-xl">
            <Avatar className="w-10 h-10 ring-2 ring-white shadow-sm">
              <AvatarImage src={gig.leader.avatar} />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-sm">
                {gig.leader.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{gig.leader.name}</p>
              <p className="text-xs text-slate-500 truncate">{gig.department}</p>
            </div>
          </div>

          {/* Meta info */}
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {gig.duration}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {gig.modality}
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {gig.requiredSkills.slice(0, 3).map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary" 
                className="text-[11px] bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
              >
                {skill}
              </Badge>
            ))}
            {gig.requiredSkills.length > 3 && (
              <Badge variant="secondary" className="text-[11px] bg-slate-100 text-slate-500">
                +{gig.requiredSkills.length - 3} más
              </Badge>
            )}
          </div>

          {/* CTA Button */}
          <Button 
            className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 text-white group/btn transition-all duration-200" 
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/gigs/${gig.id}`);
            }}
          >
            Ver Detalles
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
