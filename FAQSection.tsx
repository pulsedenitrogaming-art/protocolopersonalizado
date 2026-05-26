/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuizAnswers } from '../types';
import { Sparkles, Bone, Home, Calendar, AlertTriangle, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';

interface QuizSectionProps {
  onComplete: (answers: QuizAnswers) => void;
  savedAnswers: QuizAnswers | null;
}

export default function QuizSection({ onComplete, savedAnswers }: QuizSectionProps) {
  const [answers, setAnswers] = useState<QuizAnswers>(
    savedAnswers || {
      dogName: '',
      dogAge: 'under_6m',
      housing: 'apartment_small',
      routine: 'strict',
      currentIssue: 'pees_anywhere',
      otherPets: 'no',
    }
  );

  const [submitted, setSubmitted] = useState<boolean>(!!savedAnswers);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answers.dogName.trim()) {
      alert('Por favor, digite o nome do seu cachorro primeiro.');
      return;
    }
    setSubmitted(true);
    onComplete(answers);
  };

  const getDiagnostics = () => {
    let title = '';
    let description = '';
    let criticalFocus = '';
    let tips: string[] = [];

    if (answers.dogAge === 'under_6m') {
      title = `Plano de Treino Especial para Filhote: ${answers.dogName}`;
      description = "Filhotes possuem musculatura da bexiga imatura e níveis altíssimos de energia. O aprendizado ocorre rápido, mas exige repetições de curtíssimo intervalo.";
      criticalFocus = "Foco em Reforço Imediato (Dia 2 e 5) e Rotina de Alimentação Rígida (Dia 3).";
      tips = [
        "A bexiga do seu filhote aguenta poucas horas. Leve-o ao banheiro a cada 2 horas e sempre 15 minutos após comer.",
        "Use o cercadinho de treino (Módulo Especial) para evitar acidentes pela casa enquanto você não puder vigiar de perto.",
        "Não adianta brigar quando ele errar — ele ainda não compreende a regra e ficará com medo de urinar perto de você."
      ];
    } else if (answers.dogAge === '6m_to_1y') {
      title = `Plano de Ajuste para Jovem Ativo: ${answers.dogName}`;
      description = "Cães adolescentes estão passando por oscilações hormonais e de limites. Podem começar a demarcar território ou testar regras estabelecidas.";
      criticalFocus = "Foco em Controle de Ambiente (Dia 6) e Captura de Sinais (Dia 7).";
      tips = [
        "Preste atenção na demarcação de perna levantada. Se for macho, comece a fixar o tapete em superfícies verticais.",
        "Aumente o tempo de gasto de energia física diária para diminuir a ansiedade e erros por tédio.",
        "Higienize de forma radical as áreas antigas de erros para cessar convites olfativos."
      ];
    } else {
      title = `Plano de Reeducação de Adulto/Sênior: ${answers.dogName}`;
      description = "Cães adultos possuem velhos hábitos enraizados. Para mudar essas conexões neurais antigos, precisamos competir com recompensas irresistíveis.";
      criticalFocus = "Foco em Higienização Enzimática (Módulo 3) e Recompensas de Alto Valor (Bônus 1).";
      tips = [
        "Substitua petiscos secos comuns por frango desfiado cozido ou fígado bovino desidratado.",
        "Mantenha um cronograma muito consistente de passeios diários para descarregar necessidades fora.",
        "Use o método da Transição de Texturas caso seu cão seja resgatado e só queira fazer xixi na grama."
      ];
    }

    const housingAdvice = answers.housing.includes('apartment') 
      ? "Ambientes fechados concentram odores facilmente. O uso de um limpador enzimático ativo na remoção é crucial para que ele não repita o xixi em locais indesejados de estofados."
      : "Em residências amplas, o cão pode se afastar demais do único tapetinho e errar no trajeto. Posicione mais de uma estação sanitária em passagens estratégicas.";

    return { title, description, criticalFocus, tips, housingAdvice };
  };

  const diagnostics = submitted ? getDiagnostics() : null;

  return (
    <div className="bg-white rounded-[26px] shadow-sm border border-slate-100 p-4.5 xs:p-5 md:p-8" id="quiz-section-container">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-amber-50 rounded-2xl text-amber-600">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-2xl font-sans font-bold text-slate-900 tracking-tight">
            Central de Diagnóstico Personalizado
          </h2>
          <p className="text-sm text-slate-500 font-sans">
            Gere uma rota de ação específica para a idade e temperamento do seu cão
          </p>
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nome do Cão */}
            <div className="space-y-2">
              <label htmlFor="dogName" className="block text-sm font-semibold text-slate-700">
                Nome do seu Cachorro *
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="dogName"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
                  placeholder="Ex: Tufão, Lola, Toddy..."
                  value={answers.dogName}
                  onChange={(e) => setAnswers({ ...answers, dogName: e.target.value })}
                  required
                />
                <Bone className="absolute right-4 top-3.5 w-5 h-5 text-slate-400" />
              </div>
            </div>

            {/* Idade do Cão */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Qual é a idade dele(a)?
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
                value={answers.dogAge}
                onChange={(e) => setAnswers({ ...answers, dogAge: e.target.value as any })}
              >
                <option value="under_6m">Filhote (menos de 6 meses)</option>
                <option value="6m_to_1y">Jovem / Adolescente (6 a 12 meses)</option>
                <option value="adult">Adulto (1 a 7 anos)</option>
                <option value="senior">Sênior / Idoso (mais de 7 anos)</option>
              </select>
            </div>

            {/* Tipo de Residência */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Como é o seu ambiente doméstico?
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
                value={answers.housing}
                onChange={(e) => setAnswers({ ...answers, housing: e.target.value as any })}
              >
                <option value="apartment_small">Apartamento Pequeno / Kitnet</option>
                <option value="apartment_large">Apartamento Amplo / Cobertura</option>
                <option value="house_yard">Casa com quintal pequeno</option>
                <option value="house_large">Casa Grande com quintal amplo</option>
              </select>
            </div>

            {/* Presença de outros Pets */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Tem outros animais de estimação na casa?
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
                value={answers.otherPets}
                onChange={(e) => setAnswers({ ...answers, otherPets: e.target.value as any })}
              >
                <option value="no">Não, ele é filho único</option>
                <option value="yes">Sim, há outros cães ou gatos</option>
              </select>
            </div>

            {/* Rotina Familiar */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Como é a rotina em relação a horários?
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
                value={answers.routine}
                onChange={(e) => setAnswers({ ...answers, routine: e.target.value as any })}
              >
                <option value="strict">Rotina rígida (comida e passeios sempre no mesmo horário)</option>
                <option value="flexible">Rotina flexível (horários livres ou variados)</option>
                <option value="none_away_all_day">Fico fora o dia inteiro e o cão fica sozinho</option>
              </select>
            </div>

            {/* Problema Principal */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Qual o problema mais frequente atualmente?
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors"
                value={answers.currentIssue}
                onChange={(e) => setAnswers({ ...answers, currentIssue: e.target.value as any })}
              >
                <option value="pees_anywhere">Faz xixi em qualquer canto aleatório da casa</option>
                <option value="excitement_pee">Faz xixi de ansiedade ou quando as pessoas chegam</option>
                <option value="submissive_pee">Faz xixi de medo ou barriga para cima quando levamos bronca</option>
                <option value="marks_territory">Demarca perna levantada em sofás, paredes e sofás</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-sans font-semibold py-4 px-6 rounded-2xl transition-all shadow-md shadow-amber-500/10 hover:shadow-lg hover:shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              Gerar Protocolo de Ação Personalizado
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="p-5 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent rounded-2xl border border-amber-500/20">
            <div className="text-xs font-mono font-bold text-amber-700 uppercase tracking-wider mb-1">
              RELATÓRIO DIAGNÓSTICO ATIVO
            </div>
            <h3 className="text-2xl font-sans font-bold text-slate-800 mb-2">
              {diagnostics?.title}
            </h3>
            <p className="text-slate-600 font-sans text-sm md:text-base leading-relaxed">
              {diagnostics?.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
              <div className="flex items-center gap-2 text-amber-600 font-sans font-bold text-sm mb-3">
                <AlertTriangle className="w-4 h-4" />
                COORTE CRÍTICA DO PROTOCOLO
              </div>
              <p className="text-slate-700 font-semibold text-sm leading-relaxed">
                {diagnostics?.criticalFocus}
              </p>
              <p className="text-xs text-slate-500 font-sans mt-3">
                Recomendamos estudar esses dias com prioridade máxima no menu esquerdo do aplicativo.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
              <div className="flex items-center gap-2 text-slate-700 font-sans font-bold text-sm mb-3">
                <Home className="w-4 h-4" />
                ADAPTAÇÃO À INFRAESTRUTURA
              </div>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                {diagnostics?.housingAdvice}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-emerald-600 font-sans font-bold text-sm mb-4">
              <Lightbulb className="w-4 h-4" />
              CONSELHOS TÁTICOS DIRETOS
            </div>
            <ul className="space-y-3">
              {diagnostics?.tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-slate-600 text-sm font-sans leading-relaxed">
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold">
                    {i + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => setSubmitted(false)}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-semibold py-3.5 px-6 rounded-2xl transition-all text-center cursor-pointer text-sm"
            >
              Refazer Perguntas do Questionário
            </button>
            <div className="flex-1 text-center py-3 px-4 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-xs font-medium flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              Dica: Navegue pelo Protocolo usando o menu inferior para conferir as tarefas estruturadas!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
