import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

interface PlanItem {
  name: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

@Component({
  selector: 'app-landing',
  imports: [MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  protected readonly whatsappUrl =
    'https://wa.me/5562991795838?text=Ol%C3%A1%2C%20quero%20solicitar%20uma%20demonstra%C3%A7%C3%A3o%20do%20Axis%20Ponto.';

  protected readonly painPoints = [
    'Controle manual de ponto',
    'Erros no fechamento',
    'Esquecimentos de batida',
    'Atestados e férias difíceis de tratar',
    'Falta de rastreabilidade',
  ];

  protected readonly solutions: FeatureItem[] = [
    {
      icon: 'auto_awesome',
      title: 'Apuração automática',
      description: 'Consolide jornadas, extras, atrasos e faltas com regras consistentes.',
    },
    {
      icon: 'rule',
      title: 'Tratamento de inconsistências',
      description: 'Identifique pendências e corrija batidas antes do fechamento.',
    },
    {
      icon: 'event_repeat',
      title: 'Ocorrência por período',
      description: 'Registre férias, atestados e justificativas sem planilhas paralelas.',
    },
    {
      icon: 'fact_check',
      title: 'Fechamento mensal',
      description: 'Gere espelho, banco de horas e relatórios auditáveis em poucos cliques.',
    },
  ];

  protected readonly resources: FeatureItem[] = [
    {
      icon: 'badge',
      title: 'Gestão de funcionários',
      description: 'Cadastros, vínculos e status centralizados por empresa.',
    },
    {
      icon: 'schedule',
      title: 'Jornadas e escala 12x36',
      description: 'Configure regras de jornada, tolerâncias e escalas especiais.',
    },
    {
      icon: 'settings_input_component',
      title: 'Integração com relógio Control iD',
      description: 'Sincronize batidas do REP com mais segurança operacional.',
    },
    {
      icon: 'edit_calendar',
      title: 'Correção de batidas',
      description: 'Ajustes rastreáveis com histórico e controle de inconsistências.',
    },
    {
      icon: 'medical_information',
      title: 'Atestados, férias e justificativas',
      description: 'Trate ocorrências por período e mantenha o espelho coerente.',
    },
    {
      icon: 'description',
      title: 'Espelho de ponto',
      description: 'Visualização mensal pronta para conferência e assinatura.',
    },
    {
      icon: 'payments',
      title: 'Fechamento mensal',
      description: 'Feche competências com dados limpos para folha e gestão.',
    },
    {
      icon: 'analytics',
      title: 'Relatórios e auditoria',
      description: 'Indicadores, trilhas de alteração e exportações gerenciais.',
    },
    {
      icon: 'domain',
      title: 'Multiempresa SaaS',
      description: 'Estrutura preparada para grupos, filiais e operação B2B.',
    },
  ];

  protected readonly steps = [
    'Cadastre a empresa',
    'Configure jornadas',
    'Sincronize ou registre batidas',
    'Corrija inconsistências',
    'Gere espelho e fechamento',
  ];

  protected readonly plans: PlanItem[] = [
    {
      name: 'Essencial',
      description: 'Para empresas que precisam sair das planilhas com segurança.',
      features: ['Funcionários', 'Jornadas', 'Espelho', 'Relatórios básicos'],
    },
    {
      name: 'Profissional',
      description: 'Para operações que exigem rotina mensal madura e rastreável.',
      features: [
        'Inconsistências',
        'Banco de horas',
        'Ocorrências por período',
        'Fechamento mensal',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      description: 'Para grupos, multiempresa e ambientes com governança avançada.',
      features: [
        'Multiempresa',
        'Auditoria avançada',
        'Integração com relógio',
        'Suporte prioritário',
      ],
    },
  ];
}
