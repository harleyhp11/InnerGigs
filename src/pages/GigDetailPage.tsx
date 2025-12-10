import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { calculateMatchPercentage, getMatchingSkills } from '@/data/mockData';
import { 
  Clock, 
  MapPin, 
  TrendingUp, 
  CheckCircle2, 
  Target, 
  Award,
  ArrowLeft,
  Sparkles,
  Send,
  Zap,
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

export default function GigDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { gigs, currentUser, applyToGig, hasApplied } = useApp();
  const { toast } = useToast();
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState('');

  const gig = gigs.find(g => g.id === id);

  if (!gig || !currentUser) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-slate-500">Gig no encontrado</p>
          <Button onClick={() => navigate('/gigs')} className="mt-4">
            Volver a Gigs
          </Button>
        </div>
      </MainLayout>
    );
  }

  const matchPercentage = calculateMatchPercentage(currentUser.skills, gig.requiredSkills);
  const matchingSkills = getMatchingSkills(currentUser.skills, gig.requiredSkills);
  const alreadyApplied = hasApplied(gig.id);

  const handleApply = () => {
    if (!applicationMessage.trim()) {
      toast({
        title: 'Error',
        description: 'Por favor escribe un mensaje para tu postulación',
        variant: 'destructive',
      });
      return;
    }

    applyToGig(gig.id, applicationMessage);
    setShowApplicationModal(false);
    setApplicationMessage('');
    toast({
      title: '¡Postulación enviada!',
      description: 'El líder del proyecto revisará tu postulación pronto.',
    });
  };

  const getAreaGradient = (area: string) => {
    switch (area) {
      case 'Tecnología': return 'from-blue-600 via-blue-700 to-cyan-700';
      case 'Marketing': return 'from-pink-600 via-rose-600 to-red-600';
      case 'Finanzas': return 'from-violet-600 via-purple-600 to-indigo-600';
      case 'Operaciones': return 'from-emerald-600 via-green-600 to-teal-600';
      default: return 'from-amber-600 via-orange-600 to-red-600';
    }
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>

        {/* Hero Header Card */}
        <Card className="card-premium overflow-hidden">
          <div className={`h-2 bg-gradient-to-r ${getAreaGradient(gig.area)}`} />
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap mb-4">
                  {gig.isNew && (
                    <Badge className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Nuevo
                    </Badge>
                  )}
                  <Badge variant="outline" className="border-slate-200 text-slate-600">
                    {gig.area}
                  </Badge>
                  <Badge variant="outline" className="border-slate-200 text-slate-600">
                    Nivel: {gig.level}
                  </Badge>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">{gig.title}</h1>
                <p className="text-lg text-slate-500 leading-relaxed">{gig.description}</p>
              </div>

              {/* Match Score */}
              {matchPercentage > 0 && (
                <div className={`flex-shrink-0 w-28 h-28 rounded-3xl bg-gradient-to-br ${
                  matchPercentage >= 75 ? 'from-emerald-500 to-green-600' :
                  matchPercentage >= 50 ? 'from-blue-500 to-cyan-600' :
                  'from-slate-400 to-slate-500'
                } flex flex-col items-center justify-center text-white shadow-xl`}>
                  <span className="text-4xl font-bold">{matchPercentage}</span>
                  <span className="text-xs font-medium opacity-90">% MATCH</span>
                </div>
              )}
            </div>

            {/* Leader Info */}
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl mb-6">
              <Avatar className="w-14 h-14 ring-4 ring-white shadow-md">
                <AvatarImage src={gig.leader.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-lg">
                  {gig.leader.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-slate-900 text-lg">{gig.leader.name}</p>
                <p className="text-sm text-slate-500">{gig.department} • {gig.area}</p>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl">
                <Clock className="w-5 h-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">{gig.duration}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl">
                <MapPin className="w-5 h-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">{gig.modality}</span>
              </div>
            </div>

            {/* Matching Skills Card */}
            {matchingSkills.length > 0 && (
              <div className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-emerald-900">¡Este gig es ideal para ti!</p>
                    <p className="text-sm text-emerald-700">Tus habilidades que coinciden:</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {matchingSkills.map(skill => (
                    <Badge key={skill} className="bg-emerald-600 text-white border-0 px-3 py-1">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Objectives */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  Objetivos del Proyecto
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {gig.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-4 p-3 bg-slate-50 rounded-xl">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="text-slate-700 pt-1">{objective}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Deliverables */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  Entregables
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {gig.deliverables.map((deliverable, index) => (
                    <li key={index} className="flex items-start gap-4 p-3 bg-slate-50 rounded-xl">
                      <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0 font-bold">
                        {index + 1}
                      </div>
                      <span className="text-slate-700 pt-1">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="card-premium bg-gradient-to-br from-amber-50 via-white to-orange-50">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  Beneficios
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {gig.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-4 p-3 bg-white/80 rounded-xl border border-amber-100">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <span className="text-slate-700 pt-1">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills Required */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Habilidades Requeridas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {gig.requiredSkills.map(skill => {
                    const isMatch = matchingSkills.includes(skill);
                    return (
                      <Badge
                        key={skill}
                        className={isMatch 
                          ? 'bg-emerald-600 text-white border-0' 
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                        }
                      >
                        {isMatch && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {skill}
                      </Badge>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Application Button */}
            <Card className="card-premium sticky top-24">
              <CardContent className="p-6">
                {alreadyApplied ? (
                  <Button 
                    disabled 
                    className="w-full h-12 rounded-xl bg-emerald-100 text-emerald-700 border-0"
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Postulación Enviada
                  </Button>
                ) : (
                  <Button 
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-medium shadow-lg shadow-blue-600/25" 
                    onClick={() => setShowApplicationModal(true)}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Postularme a este Gig
                  </Button>
                )}
                <p className="text-xs text-slate-500 text-center mt-4">
                  {alreadyApplied 
                    ? 'El líder revisará tu postulación pronto'
                    : 'Envía tu postulación y el líder te contactará'
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <Dialog open={showApplicationModal} onOpenChange={setShowApplicationModal}>
        <DialogContent className="sm:max-w-[500px] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">Postular a {gig.title}</DialogTitle>
            <DialogDescription>
              Cuéntale al líder por qué eres el candidato ideal para este proyecto
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium text-slate-700">
                Mensaje de postulación
              </Label>
              <Textarea
                id="message"
                placeholder="Ejemplo: Me interesa este proyecto porque tengo experiencia en..."
                value={applicationMessage}
                onChange={(e) => setApplicationMessage(e.target.value)}
                rows={6}
                className="resize-none rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500/20"
              />
              <p className="text-xs text-slate-500">
                Mínimo 20 caracteres ({applicationMessage.length}/20)
              </p>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => setShowApplicationModal(false)}
              className="rounded-xl"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleApply} 
              disabled={applicationMessage.length < 20}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar Postulación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
