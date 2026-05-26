/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { DayProtocol } from '../types';
import { daysProtocolData } from '../data/protocolData';
import { CheckCircle, AlertOctagon, HelpCircle, ArrowRight, ArrowLeft, Award, ListChecks, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProtocolSectionProps {
  onDayCompleteChange: (completedDays: number[]) => void;
  savedCompletedDays: number[];
  dogName: string;
}

export default function ProtocolSection({ onDayCompleteChange, savedCompletedDays, dogName }: ProtocolSectionProps) {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [completedDays, setCompletedDays] = useState<number[]>(savedCompletedDays);
  
  // Custom checked tasks for each day stored in LocalStorage
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>(() => {
    try {
      const stored = localStorage.getItem('patasexpert_checked_tasks');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('patasexpert_checked_tasks', JSON.stringify(checkedTasks));
  }, [checkedTasks]);

  const handleTaskToggle = (dayNum: number, taskIndex: number) => {
    const key = `day-${dayNum}-task-${taskIndex}`;
    setCheckedTasks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDayCompleteToggle = (dayNum: number) => {
    let updated: number[];
    if (completedDays.includes(dayNum)) {
      updated = completedDays.filter(d => d !== dayNum);
    } else {
      updated = [...completedDays, dayNum].sort((a, b) => a - b);
    }
    setCompletedDays(updated);
    onDayCompleteChange(updated);
  };

  const currentDay = daysProtocolData.find(d => d.dayNum === activeDay) || daysProtocolData[0];
  const progressPercent = Math.round((completedDays.length / 12) * 100);

  return (
    <div className="space-y-6" id="protocol-section-root">
      {/* Progresso Geral */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-5 text-white shadow-sm border border-slate-950">
        <div className="flex flex-col gap-3">
          <div className="space-y-1">
            <span className="text-[8px] font-mono font-bold text-amber-500 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md block w-fit">
              PROTOCOLO DE 12 DIAS ATIVO
            </span>
            <h3 className="text-base font-sans font-black tracking-tight text-white pt-1">
              Treino Prático {dogName ? `de ${dogName}` : 'Higiênico'}
            </h3>
            <p className="text-slate-400 text-xxs font-sans leading-relaxed">
              Complete as tarefas diárias e sinale como concluído para avançar no cronograma.
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-850 pt-3 mt-1">
            <div className="text-left">
              <span className="text-lg font-mono font-black text-amber-500">{completedDays.length}</span>
              <span className="text-slate-400 text-xxs"> / 12 Dias Completos</span>
            </div>
            <div className="text-xxs font-mono font-bold text-emerald-400">
              Taxa de Sucesso: {progressPercent}%
            </div>
          </div>
        </div>

        {/* Barra de Progresso */}
        <div className="mt-4 w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
          <div 
            className="bg-amber-500 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Grid de Dias para Seleção */}
      <div className="bg-white rounded-3xl p-4 md:p-6 border border-slate-100 shadow-sm">
        <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">
          Selecione a Etapa Atual do Treinamento:
        </h4>
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2">
          {daysProtocolData.map((day) => {
            const isCompleted = completedDays.includes(day.dayNum);
            const isActive = activeDay === day.dayNum;
            return (
              <button
                key={day.dayNum}
                onClick={() => setActiveDay(day.dayNum)}
                className={`py-3.5 px-3 rounded-2xl font-mono font-bold text-sm transition-all text-center border cursor-pointer flex flex-col items-center justify-center relative ${
                  isActive
                    ? 'bg-amber-500 border-amber-500 text-white shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100/50'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100/60'
                }`}
              >
                <span className="text-xxs opacity-80 uppercase leading-none mb-1">Dia</span>
                <span className="text-base leading-none">{day.dayNum}</span>
                {isCompleted && !isActive && (
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xxxxs border border-white">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Conteúdo Dinâmico do Dia Ativo */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-[26px] p-4.5 xs:p-5 md:p-8 border border-slate-100 shadow-sm space-y-6"
        >
          {/* Header do Dia */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md uppercase">
                  Protocolo PatasPro — Dia {currentDay.dayNum} de 12
                </span>
                {completedDays.includes(currentDay.dayNum) && (
                  <span className="text-xs font-sans font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Concluído
                  </span>
                )}
              </div>
              <h3 className="text-2xl md:text-3xl font-sans font-black text-slate-900 tracking-tight">
                {currentDay.title}
              </h3>
            </div>

            <button
              onClick={() => handleDayCompleteToggle(currentDay.dayNum)}
              className={`px-5 py-3 rounded-2xl font-sans font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
                completedDays.includes(currentDay.dayNum)
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/10 shadow-sm'
                  : 'bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              {completedDays.includes(currentDay.dayNum) ? 'Dia Concluído! ✓' : 'Marcar Dia como Concluído'}
            </button>
          </div>

          {/* Objetivo Principal */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <div className="text-xxs font-mono font-bold text-slate-400 uppercase tracking-widest mb-1">
              OBJETIVO METODOLÓGICO DO DIA
            </div>
            <p className="text-slate-800 font-sans font-semibold text-base leading-relaxed">
              {currentDay.objective}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bloco de Tarefas / Checkbox Interativo */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-800 font-sans font-bold text-sm">
                <ListChecks className="w-4.5 h-4.5 text-amber-500" />
                TAREFAS QUE VOCÊ DEVE EXECUTAR HOJE:
              </div>
              <ul className="space-y-3">
                {currentDay.tasks.map((task, i) => {
                  const key = `day-${currentDay.dayNum}-task-${i}`;
                  const isChecked = !!checkedTasks[key];
                  return (
                    <li 
                      key={i}
                      onClick={() => handleTaskToggle(currentDay.dayNum, i)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-3 ${
                        isChecked 
                          ? 'bg-emerald-50/45 border-emerald-100 text-slate-600' 
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}} // handled by parent click
                        className="w-5 h-5 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500/20 pointer-events-none mt-0.5"
                      />
                      <span className={`text-sm leading-relaxed ${isChecked ? 'line-through text-slate-400' : ''}`}>
                        {task}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Sinais de Progresso e Erros a Evitar */}
            <div className="space-y-6">
              {/* Sinais de Progresso */}
              <div className="bg-emerald-50/40 border border-emerald-100 p-5 rounded-2xl space-y-3">
                <div className="text-xs font-sans font-bold text-emerald-700 flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                  Sinais de evolução canina hoje:
                </div>
                <ul className="space-y-2">
                  {currentDay.signalsOfProgress.map((signal, idx) => (
                    <li key={idx} className="text-xs text-slate-600 font-sans leading-relaxed flex gap-2">
                      <span className="text-emerald-500">✓</span>
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Erros para evitar */}
              <div className="bg-rose-50/40 border border-rose-100 p-5 rounded-2xl space-y-3">
                <div className="text-xs font-sans font-bold text-rose-700 flex items-center gap-1.5 uppercase tracking-wider">
                  <AlertOctagon className="w-4 h-4 text-rose-500" />
                  Erros graves para evitar de todas as formas:
                </div>
                <ul className="space-y-2">
                  {currentDay.mistakesToAvoid.map((mistake, idx) => (
                    <li key={idx} className="text-xs text-slate-600 font-sans leading-relaxed flex gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Explicação detalhada */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="font-sans font-bold text-slate-800 flex items-center gap-2">
              <HelpCircle className="w-4.5 h-4.5 text-slate-400" />
              Por Que Esse Dia é Importante?
            </h4>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans">
              {currentDay.explanation}
            </p>
          </div>

          {/* Exemplos Práticos */}
          {currentDay.practicalExamples && currentDay.practicalExamples.length > 0 && (
            <div className="bg-amber-50/40 border border-amber-100 p-5 rounded-2xl space-y-3">
              <h4 className="font-sans font-bold text-amber-800 flex items-center gap-2 text-sm uppercase tracking-wider">
                <ThumbsUp className="w-4 h-4" />
                Dica de Ouro & Exemplo Prático
              </h4>
              {currentDay.practicalExamples.map((example, idx) => (
                <p key={idx} className="text-slate-700 text-sm leading-relaxed italic font-sans">
                  {example}
                </p>
              ))}
            </div>
          )}

          {/* Conclusão Rápida / Resumo */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500 font-sans text-center sm:text-left">
              <strong>E aí, completou tudo por hoje?</strong> Depois de testar e preencher, clique em concluir para consolidar o dia!
            </span>
            <div className="flex gap-2">
              <button
                disabled={activeDay === 1}
                onClick={() => setActiveDay(prev => Math.max(1, prev - 1))}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                disabled={activeDay === 12}
                onClick={() => setActiveDay(prev => Math.min(12, prev + 1))}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
