/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TrackerDay } from '../types';
import { Calendar, CheckCircle2, XCircle, TrendingUp, ChevronRight, FileText, ChevronLeft, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarTrackerSectionProps {
  dogName: string;
}

export default function CalendarTrackerSection({ dogName }: CalendarTrackerSectionProps) {
  // Initialize 30 days
  const [trackerDays, setTrackerDays] = useState<TrackerDay[]>(() => {
    try {
      const stored = localStorage.getItem('patasexpert_30day_tracker');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {}

    // Default template
    return Array.from({ length: 30 }, (_, i) => ({
      dayNum: i + 1,
      peeSuccess: i > 25 ? 6 : i > 18 ? 5 : i > 12 ? 4 : i > 5 ? 3 : 1, // subtle mock defaults so it starts looking populated/fun
      peeError: i > 25 ? 0 : i > 18 ? 1 : i > 12 ? 2 : i > 5 ? 3 : 4,
      poopSuccess: i > 20 ? 2 : i > 10 ? 1 : 0,
      poopError: i > 20 ? 0 : i > 10 ? 1 : 1,
      notes: '',
      completed: i < 3, // mark first 3 days completed by default to showcase
    }));
  });

  const [selectedDayNum, setSelectedDayNum] = useState<number | null>(null);
  
  // Temporary edit state
  const [editPeeSuccess, setEditPeeSuccess] = useState<number>(0);
  const [editPeeError, setEditPeeError] = useState<number>(0);
  const [editPoopSuccess, setEditPoopSuccess] = useState<number>(0);
  const [editPoopError, setEditPoopError] = useState<number>(0);
  const [editNotes, setEditNotes] = useState<string>('');
  const [editCompleted, setEditCompleted] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('patasexpert_30day_tracker', JSON.stringify(trackerDays));
  }, [trackerDays]);

  // Open edit modal
  const handleOpenDay = (day: TrackerDay) => {
    setSelectedDayNum(day.dayNum);
    setEditPeeSuccess(day.peeSuccess);
    setEditPeeError(day.peeError);
    setEditPoopSuccess(day.poopSuccess);
    setEditPoopError(day.poopError);
    setEditNotes(day.notes);
    setEditCompleted(day.completed);
  };

  // Save day edits
  const handleSaveDay = () => {
    if (selectedDayNum === null) return;

    setTrackerDays(prev => 
      prev.map(day => {
        if (day.dayNum === selectedDayNum) {
          return {
            ...day,
            peeSuccess: editPeeSuccess,
            peeError: editPeeError,
            poopSuccess: editPoopSuccess,
            poopError: editPoopError,
            notes: editNotes,
            completed: editCompleted,
          };
        }
        return day;
      })
    );
    setSelectedDayNum(null);
  };

  // Reset to original defaults
  const handleReset = () => {
    if (confirm('Deseja realmente redefinir todo o calendário de 30 dias de treino?')) {
      const reseted = Array.from({ length: 30 }, (_, i) => ({
        dayNum: i + 1,
        peeSuccess: 0,
        peeError: 0,
        poopSuccess: 0,
        poopError: 0,
        notes: '',
        completed: false,
      }));
      setTrackerDays(reseted);
    }
  };

  // Group days into 4 weeks:
  // Week 1: 1-7
  // Week 2: 8-14
  // Week 3: 15-21
  // Week 4: 22-30
  const getWeeklyStats = () => {
    const weeks = [
      { name: 'Semana 1', days: trackerDays.slice(0, 7) },
      { name: 'Semana 2', days: trackerDays.slice(7, 14) },
      { name: 'Semana 3', days: trackerDays.slice(14, 21) },
      { name: 'Semana 4', days: trackerDays.slice(21, 30) },
    ];

    return weeks.map(week => {
      let totalSuccess = 0;
      let totalError = 0;
      let completedCount = 0;

      week.days.forEach(day => {
        totalSuccess += day.peeSuccess + day.poopSuccess;
        totalError += day.peeError + day.poopError;
        if (day.completed) completedCount++;
      });

      const totalAttempts = totalSuccess + totalError;
      const successRate = totalAttempts > 0 ? Math.round((totalSuccess / totalAttempts) * 100) : 0;

      return {
        name: week.name,
        successRate,
        totalSuccess,
        totalError,
        completedCount,
        totalDaysInWeek: week.days.length,
      };
    });
  };

  const weeklyStats = getWeeklyStats();
  const selectedDay = trackerDays.find(d => d.dayNum === selectedDayNum);

  return (
    <div className="bg-white rounded-[26px] p-4.5 xs:p-5 md:p-8 border border-slate-100 shadow-sm space-y-5" id="tracker-section-container">
      
      {/* Header do Tracker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 px-1.5 bg-amber-50 rounded-lg text-amber-600 block">
              <Calendar className="w-4.5 h-4.5" />
            </span>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
              BÔNUS 2 — PLANILHA DINÂMICA
            </span>
          </div>
          <h2 className="text-xl xs:text-2xl font-sans font-black text-slate-900 tracking-tight">
            Calendário de Evolução 30 Dias
          </h2>
          <p className="text-slate-500 text-xxs xs:text-xs font-sans leading-relaxed">
            Monitoramento de progressão sanitária de {dogName || 'seu cão'} em quatro semanas.
          </p>
        </div>
        <div className="pt-1 sm:pt-0">
          <button
            onClick={handleReset}
            className="text-[10px] font-mono text-slate-400 hover:text-red-500 cursor-pointer border border-slate-200 px-2.5 py-1.5 rounded-xl hover:bg-slate-50 transition-colors w-full sm:w-auto text-center"
          >
            Redefinir Planilha
          </button>
        </div>
      </div>

      {/* Widgets Analíticos Semanais */}
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3">
        {weeklyStats.map((stat, i) => (
          <div key={i} className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans font-black text-slate-700">{stat.name}</span>
              <span className="text-[9px] font-mono font-semibold text-slate-400 bg-slate-200/50 px-1.5 py-0.5 rounded">
                {stat.completedCount} / {stat.totalDaysInWeek} d
              </span>
            </div>
            
            {/* Medidor de progresso visual */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-500 font-sans">Acertos %</span>
                <span className="font-mono font-bold text-amber-600">{stat.successRate}%</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${stat.successRate}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between text-[10px] font-mono text-slate-550 pt-1.5 border-t border-slate-200/30">
              <span className="flex items-center gap-1 text-emerald-600 font-bold">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                {stat.totalSuccess}
              </span>
              <span className="flex items-center gap-1 text-rose-500 font-bold">
                <XCircle className="w-3 h-3 text-rose-500" />
                {stat.totalError}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Gráfico do Progresso (Área/Linha Simplificada com Barras SVG) */}
      <div className="bg-slate-50/70 rounded-2xl p-4 border border-slate-100 space-y-3">
        <h4 className="text-[10px] font-sans font-black text-slate-500 flex items-center gap-1.5 uppercase tracking-wide">
          <BarChart2 className="w-3.5 h-3.5 text-amber-500" />
          Taxa de Acerto Semanal:
        </h4>

        <div className="h-32 flex items-end justify-between px-3 pt-5 border-b border-l border-slate-205 relative">
          <div className="absolute left-1.5 top-0 text-[8px] font-mono text-slate-400">100%</div>
          <div className="absolute left-1.5 top-8 text-[8px] font-mono text-slate-400">75%</div>
          <div className="absolute left-1.5 top-16 text-[8px] font-mono text-slate-400">50%</div>
          <div className="absolute left-1.5 top-24 text-[8px] font-mono text-slate-400">25%</div>

          {weeklyStats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1 w-1/5 group">
              {/* Bar */}
              <div className="w-full max-w-[28px] bg-slate-200 rounded-t h-20 relative overflow-hidden">
                <div 
                  className="bg-gradient-to-t from-amber-600 to-amber-400 absolute bottom-0 left-0 right-0 rounded-t transition-all duration-500"
                  style={{ height: `${stat.successRate}%` }}
                />
              </div>
              <span className="text-[9px] font-mono font-bold text-slate-500">{stat.name.replace('emana ', 'S')}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grade de 30 Dias */}
      <div>
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3.5 leading-snug">
          Toque em qualquer dia para registrar as ocorrências higiênicas:
        </h4>

        <div className="grid grid-cols-5 xs:grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-2">
          {trackerDays.map((day) => {
            const hasData = day.peeSuccess > 0 || day.peeError > 0 || day.poopSuccess > 0 || day.poopError > 0;
            const total = day.peeSuccess + day.peeError + day.poopSuccess + day.poopError;
            const successRate = total > 0 ? Math.round(((day.peeSuccess + day.poopSuccess) / total) * 100) : 0;

            let badgeColor = "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100/80";
            let indicator = null;

            if (day.completed) {
              if (!hasData) {
                badgeColor = "bg-slate-100 border-slate-300 text-slate-400";
                indicator = <span className="text-[8px] font-mono font-bold">Vazio</span>;
              } else if (successRate >= 80) {
                badgeColor = "bg-emerald-500 border-emerald-600 text-white shadow-sm hover:bg-emerald-600";
                indicator = <span className="text-xs">🐾</span>;
              } else if (successRate >= 50) {
                badgeColor = "bg-amber-400 border-amber-500 text-slate-900 shadow-sm hover:bg-amber-500";
                indicator = <span className="text-xs">🐾</span>;
              } else {
                badgeColor = "bg-rose-500 border-rose-600 text-white shadow-sm hover:bg-rose-600";
                indicator = <span className="text-[10px]">⚠️</span>;
              }
            } else {
              indicator = <span className="text-[10px] font-mono text-slate-300">—</span>;
            }

            return (
              <button
                key={day.dayNum}
                onClick={() => handleOpenDay(day)}
                className={`p-1.5 py-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-between items-center h-16 w-full ${badgeColor}`}
                title={`Dia ${day.dayNum} - ${day.completed ? `${successRate}% de acertos` : 'Não registrado'}`}
              >
                <span className="text-[9px] font-mono font-bold uppercase leading-none opacity-90">Dia {day.dayNum}</span>
                <div className="flex items-center justify-center flex-grow mt-1 select-none">
                  {indicator}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-2.5 justify-center pt-3.5 text-[9px] font-mono text-slate-400 border-t border-slate-100 mt-3.5">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded border border-emerald-600"></span>
            <span>80%+ Acertos (🐾)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-amber-400 rounded border border-amber-500"></span>
            <span>50%+ Acertos (🐾)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-rose-500 rounded border border-rose-600"></span>
            <span>&lt;50% Acertos (⚠️)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-slate-50 rounded border border-slate-200"></span>
            <span>Sem registro (—)</span>
          </div>
        </div>
      </div>

      {/* Modal Lateral de Ajuste de Dados */}
      <AnimatePresence>
        {selectedDayNum !== null && selectedDay && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 space-y-6 shadow-xl border border-slate-100 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedDayNum(null)}
                className="absolute right-5 top-5 text-slate-400 hover:text-slate-600 text-lg font-mono"
              >
                ✕
              </button>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-amber-600 uppercase">Ficha Diária de Registro</span>
                <h3 className="text-2xl font-sans font-black text-slate-900">
                  Dia {selectedDayNum} de Treinamento
                </h3>
                <p className="text-xs text-slate-400 font-sans">
                  Insira o total de acertos e erros que seu cão cometeu hoje.
                </p>
              </div>

              {/* Registro de Xixi */}
              <div className="space-y-4">
                <h4 className="text-xs font-sans font-extrabold text-slate-400 uppercase tracking-wider">
                  1. Ocorrências de Urina (Xixi)
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <label className="text-xxs font-sans font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> ACERTOS NO NOVO BANHEIRO:
                    </label>
                    <div className="flex items-center justify-between pt-1">
                      <button 
                        type="button"
                        onClick={() => setEditPeeSuccess(prev => Math.max(0, prev - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-black text-lg text-slate-800">{editPeeSuccess}</span>
                      <button 
                        type="button"
                        onClick={() => setEditPeeSuccess(prev => prev + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <label className="text-xxs font-sans font-bold text-rose-700 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5 text-rose-400" /> ERROS PELA CASA:
                    </label>
                    <div className="flex items-center justify-between pt-1">
                      <button 
                        type="button"
                        onClick={() => setEditPeeError(prev => Math.max(0, prev - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-black text-lg text-slate-800">{editPeeError}</span>
                      <button 
                        type="button"
                        onClick={() => setEditPeeError(prev => prev + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Registro de Cocô */}
              <div className="space-y-4">
                <h4 className="text-xs font-sans font-extrabold text-slate-400 uppercase tracking-wider">
                  2. Ocorrências de Fezes (Cocô)
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <label className="text-xxs font-sans font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> ACERTOS NO NOVO BANHEIRO:
                    </label>
                    <div className="flex items-center justify-between pt-1">
                      <button 
                        type="button"
                        onClick={() => setEditPoopSuccess(prev => Math.max(0, prev - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-black text-lg text-slate-800">{editPoopSuccess}</span>
                      <button 
                        type="button"
                        onClick={() => setEditPoopSuccess(prev => prev + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <label className="text-xxs font-sans font-bold text-rose-700 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5 text-rose-400" /> ERROS PELA CASA:
                    </label>
                    <div className="flex items-center justify-between pt-1">
                      <button 
                        type="button"
                        onClick={() => setEditPoopError(prev => Math.max(0, prev - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-black text-lg text-slate-800">{editPoopError}</span>
                      <button 
                        type="button"
                        onClick={() => setEditPoopError(prev => prev + 1)}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-sm font-bold flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Observações */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 block">
                  Anotações e Observações (opcional)
                </label>
                <textarea
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-colors h-20 text-sm font-sans"
                  placeholder="Ex: Teve uma recaída no pé do sofá devido fogos artificiais..."
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                />
              </div>

              {/* Completo? */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="dayCompleted"
                  checked={editCompleted}
                  onChange={(e) => setEditCompleted(e.target.checked)}
                  className="w-5 h-5 text-emerald-500 rounded border-slate-300 focus:ring-emerald-500/20 cursor-pointer"
                />
                <label htmlFor="dayCompleted" className="text-sm font-sans font-bold text-slate-700 cursor-pointer select-none">
                  Marcar este dia de treinamento como validado e fechado!
                </label>
              </div>

              {/* Botões do Modal */}
              <div className="flex gap-4 pt-2">
                <button
                  onClick={() => setSelectedDayNum(null)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-sans font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer text-sm"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveDay}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-sans font-semibold py-3 px-4 rounded-xl transition-all shadow-md shadow-amber-500/10 cursor-pointer text-sm"
                >
                  Salvar Registro
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
