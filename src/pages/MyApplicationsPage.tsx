import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, MapPin, CheckCircle2, XCircle, AlertCircle, FileText, ArrowRight, MessageSquare } from 'lucide-react';

export default function MyApplicationsPage() {
  const navigate = useNavigate();
  const { applications, gigs, currentUser } = useApp();

  if (!currentUser) return null;

  const userApplications = applications
    .filter(app => app.userId === currentUser.id)
    .map(app => ({
      ...app,
      gig: gigs.find(g => g.id === app.gigId),
    }))
    .filter(app => app.gig);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'En revisión':
        return {
          icon: AlertCircle,
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          textColor: 'text-blue-700',
          iconBg: 'bg-blue-100',
          label: 'En Revisión',
        };
      case 'Aceptado':
        return {
          icon: CheckCircle2,
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-200',
          textColor: 'text-emerald-700',
          iconBg: 'bg-emerald-100',
          label: 'Aceptado',
        };
      case 'No seleccionado':
        return {
          icon: XCircle,
          bgColor: 'bg-slate-50',
          borderColor: 'border-slate-200',
          textColor: 'text-slate-600',
          iconBg: 'bg-slate-100',
          label: 'No Seleccionado',
        };
      default:
        return {
          icon: AlertCircle,
          bgColor: 'bg-slate-50',
          borderColor: 'border-slate-200',
          textColor: 'text-slate-600',
          iconBg: 'bg-slate-100',
          label: status,
        };
    }
  };

  // Count by status
  const statusCounts = {
    'En revisión': userApplications.filter(a => a.status === 'En revisión').length,
    'Aceptado': userApplications.filter(a => a.status === 'Aceptado').length,
    'No seleccionado': userApplications.filter(a => a.status === 'No seleccionado').length,
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Mis Postulaciones</h1>
            <p className="text-slate-500">
              Tienes {userApplications.length} postulación{userApplications.length !== 1 ? 'es' : ''}
            </p>
          </div>
          <Button 
            onClick={() => navigate('/gigs')}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
          >
            Explorar más Gigs
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Status Summary Cards */}
        {userApplications.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            <Card className="card-premium bg-blue-50/50 border-blue-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{statusCounts['En revisión']}</p>
                  <p className="text-xs text-slate-500">En revisión</p>
                </div>
              </CardContent>
            </Card>
            <Card className="card-premium bg-emerald-50/50 border-emerald-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{statusCounts['Aceptado']}</p>
                  <p className="text-xs text-slate-500">Aceptadas</p>
                </div>
              </CardContent>
            </Card>
            <Card className="card-premium bg-slate-50/50 border-slate-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{statusCounts['No seleccionado']}</p>
                  <p className="text-xs text-slate-500">No seleccionadas</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Applications List */}
        {userApplications.length > 0 ? (
          <div className="space-y-4">
            {userApplications.map((application) => {
              const gig = application.gig!;
              const statusConfig = getStatusConfig(application.status);
              const StatusIcon = statusConfig.icon;

              return (
                <Card key={application.id} className="card-premium overflow-hidden">
                  {/* Status bar */}
                  <div className={`h-1 ${
                    application.status === 'Aceptado' ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
                    application.status === 'En revisión' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                    'bg-gradient-to-r from-slate-300 to-slate-400'
                  }`} />
                  
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 flex-wrap mb-2">
                          <h3 className="text-xl font-bold text-slate-900">{gig.title}</h3>
                          <Badge className={`${statusConfig.bgColor} ${statusConfig.textColor} border ${statusConfig.borderColor}`}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {statusConfig.label}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-500 line-clamp-2">
                          {gig.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4 p-3 bg-slate-50 rounded-xl">
                      <Avatar className="w-10 h-10 ring-2 ring-white shadow-sm">
                        <AvatarImage src={gig.leader.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white">
                          {gig.leader.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{gig.leader.name}</p>
                        <p className="text-xs text-slate-500">{gig.department}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {gig.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {gig.modality}
                      </div>
                      <Badge variant="outline" className="text-xs border-slate-200 text-slate-500">
                        {gig.area}
                      </Badge>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 mb-4 border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="w-4 h-4 text-slate-400" />
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Tu mensaje</span>
                      </div>
                      <p className="text-sm text-slate-600 italic">"{application.message}"</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-xs text-slate-400">
                        Postulado el {new Date(application.appliedAt).toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                      <Button 
                        variant="outline" 
                        onClick={() => navigate(`/gigs/${gig.id}`)}
                        className="rounded-xl border-slate-200 hover:bg-slate-50"
                      >
                        Ver Detalles
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="card-premium p-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No tienes postulaciones aún</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                Explora los gigs disponibles y postúlate a los que te interesen
              </p>
              <Button 
                onClick={() => navigate('/gigs')}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
              >
                Explorar Gigs
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}
