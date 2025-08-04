import { useState, useEffect } from 'react';
import { 
  Users, 
  FileQuestion, 
  ClipboardList, 
  TrendingUp,
  School,
  Trophy,
  Target,
  BookOpen
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalQuestions: 0,
    totalEvaluations: 0,
    averageScore: 0,
    totalSchools: 0,
    activeEvaluations: 0,
    completedEvaluations: 0,
    topSkills: []
  });

  // Dados mockados para demonstração
  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setStats({
        totalStudents: 1247,
        totalQuestions: 892,
        totalEvaluations: 156,
        averageScore: 7.4,
        totalSchools: 12,
        activeEvaluations: 8,
        completedEvaluations: 148,
        topSkills: [
          { code: 'EF05MA01', description: 'Ler, escrever e ordenar números naturais', performance: 85 },
          { code: 'EF05LP01', description: 'Grafar palavras utilizando regras de correspondência', performance: 78 },
          { code: 'EF05CI01', description: 'Explorar fenômenos da vida cotidiana', performance: 72 },
        ]
      });
    }, 1000);
  }, []);

  const StatCard = ({ title, value, description, icon: Icon, color = "blue" }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 text-${color}-600`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {getGreeting()}, {user?.name}!
        </h1>
        <p className="text-muted-foreground">
          Aqui está um resumo das atividades do sistema de avaliação.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total de Estudantes"
          value={stats.totalStudents.toLocaleString()}
          description="Estudantes cadastrados"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Questões Disponíveis"
          value={stats.totalQuestions.toLocaleString()}
          description="Questões no banco"
          icon={FileQuestion}
          color="green"
        />
        <StatCard
          title="Avaliações Criadas"
          value={stats.totalEvaluations}
          description={`${stats.activeEvaluations} ativas`}
          icon={ClipboardList}
          color="orange"
        />
        <StatCard
          title="Média Geral"
          value={stats.averageScore.toFixed(1)}
          description="Pontuação média"
          icon={TrendingUp}
          color="purple"
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
          <CardDescription>
            Acesse rapidamente as funcionalidades mais utilizadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-20 flex-col">
              <Users className="h-6 w-6 mb-2" />
              Importar Estudantes
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <FileQuestion className="h-6 w-6 mb-2" />
              Importar Questões
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <ClipboardList className="h-6 w-6 mb-2" />
              Nova Avaliação
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Trophy className="h-6 w-6 mb-2" />
              Ver Rankings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity & Top Skills */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
            <CardDescription>
              Últimas ações realizadas no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Avaliação de Matemática - 5º Ano</p>
                  <p className="text-xs text-muted-foreground">Criada há 2 horas</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">45 novos estudantes importados</p>
                  <p className="text-xs text-muted-foreground">Há 4 horas</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Relatório mensal gerado</p>
                  <p className="text-xs text-muted-foreground">Ontem</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Habilidades em Destaque</CardTitle>
            <CardDescription>
              Habilidades BNCC com melhor performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topSkills.map((skill, index) => (
                <div key={skill.code} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{skill.code}</Badge>
                      <span className="text-sm font-medium">{skill.performance}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {skill.description}
                    </p>
                  </div>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${skill.performance}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Escolas Ativas</CardTitle>
            <School className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSchools}</div>
            <p className="text-xs text-muted-foreground">
              Escolas participantes da rede
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliações Ativas</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeEvaluations}</div>
            <p className="text-xs text-muted-foreground">
              Avaliações em andamento
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conclusão</CardTitle>
            <BookOpen className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((stats.completedEvaluations / stats.totalEvaluations) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Avaliações concluídas
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

