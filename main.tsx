/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Award, Printer, ShieldAlert, Sparkles, Heart } from 'lucide-react';

interface CertificateSectionProps {
  dogName: string;
  userEmail?: string;
}

export default function CertificateSection({ dogName = 'Pipoca', userEmail = 'tutor@exemplo.com' }: CertificateSectionProps) {
  const [breed, setBreed] = useState<string>('Vira-lata (SRD)');
  const [inputName, setInputName] = useState<string>(dogName || 'Pipoca');
  const [badgeType, setBadgeType] = useState<string>('gold_paw');
  const [customText, setCustomText] = useState<string>('Concluído com maestria, reforço positivo de salsicha e zero broncas!');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-[26px] p-4.5 xs:p-5 md:p-8 border border-slate-100 shadow-sm space-y-5" id="certificate-generator-root">
      
      {/* Header explicativo */}
      <div className="space-y-1 pb-4 border-b border-slate-100">
        <span className="text-xs font-mono font-bold text-amber-600 uppercase">RECONHECIMENTO OFICIAL</span>
        <h2 className="text-2xl md:text-3xl font-sans font-black text-slate-900 tracking-tight">
          Gerador de Diploma PatasExpert 🎓
        </h2>
        <p className="text-slate-500 text-sm font-sans leading-relaxed">
          Comemore a vitória do seu grande amigo! Após completar o treino, customize e imprima o certificado oficial de formatura.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Painel de Configurações */}
        <div className="space-y-5 bg-slate-50 p-5 rounded-2xl border border-slate-100 lg:col-span-1">
          <h3 className="text-sm font-sans font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Customizar Detalhes:
          </h3>

          {/* Nome do Cão */}
          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-700 block">Nome do Graduando:</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
            />
          </div>

          {/* Raça */}
          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-700 block">Raça Canina:</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
            />
          </div>

          {/* Selo */}
          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-700 block">Tipo de Selo Real:</label>
            <select
              className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
              value={badgeType}
              onChange={(e) => setBadgeType(e.target.value)}
            >
              <option value="gold_paw">🥇 Pata Real de Ouro</option>
              <option value="elite_warrior">⚔️ Guerreiro Higiênico de Elite</option>
              <option value="sausage_enjoyer">🌭 Campeão Devorador de Salsicha</option>
              <option value="positive_ambassador">🕊️ Embaixador da Convivência Feliz</option>
            </select>
          </div>

          {/* Dedicatória ou Observação */}
          <div className="space-y-1 text-xs">
            <label className="font-semibold text-slate-700 block">Nota de Mérito:</label>
            <textarea
              className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 h-16"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
            />
          </div>

          {/* Botão de Impressão */}
          <button
            onClick={handlePrint}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-xl transition-all font-sans font-bold flex items-center justify-center gap-2 text-xs uppercase cursor-pointer shadow-sm"
          >
            <Printer className="w-4 h-4" />
            Imprimir ou Salvar PDF (A4)
          </button>
        </div>

        {/* Visualização do Diploma - Premium Canvas */}
        <div className="lg:col-span-2 flex justify-center items-center">
          
          <div 
            className="w-full max-w-2xl bg-gradient-to-br from-amber-50 to-orange-50/35 border-8 border-double border-amber-600/40 p-6 md:p-10 rounded-xl shadow-lg relative font-serif text-center space-y-6 overflow-hidden md:aspect-[1.41] flex flex-col justify-between"
            id="printable-diploma-element"
            style={{ backgroundImage: 'radial-gradient(#d9770611 1px, transparent 0)', backgroundSize: '24px 24px' }}
          >
            {/* Decorações do Canvas */}
            <div className="absolute top-2 left-2 right-2 bottom-2 border border-amber-600/10 pointer-events-none" />
            
            {/* Linha 1: Cabeçalho */}
            <div className="space-y-1">
              <span className="text-amber-700 text-xxs font-mono tracking-widest font-bold uppercase block">
                REPÚBLICA DA CONVIVÊNCIA CANINA HARMONIOSA
              </span>
              <h1 className="text-xl md:text-3xl font-sans font-black tracking-tight text-slate-900 uppercase">
                Diploma de Conclusão e Mérito Higiênico
              </h1>
              <div className="h-0.5 w-1/3 bg-amber-600/40 mx-auto" />
            </div>

            {/* Linha 2: Certificação do nome */}
            <div className="space-y-2">
              <p className="text-slate-550 text-xs italic">
                Certificamos solenemente com louvor e honras de realeza canina que:
              </p>
              <h2 className="text-3xl md:text-4xl font-sans font-extrabold text-amber-800 italic tracking-tight drop-shadow-sm">
                {inputName || 'Pipoca'}
              </h2>
              <p className="text-slate-600 text-xs md:text-sm font-sans">
                da distinta raça canina <strong className="text-slate-800 underline">{breed || 'Vira-lata'}</strong>, concluiu com 100% de integridade e inteligência prática o
              </p>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 bg-amber-600/5 py-1 px-4 rounded-full max-w-fit mx-auto border border-amber-600/10">
                Protocolo de 12 Dias PatasExpert
              </p>
            </div>

            {/* Linha 3: Notas de mérito do tutor e do cão */}
            <div className="space-y-1 py-1 max-w-md mx-auto">
              <p className="text-slate-500 font-sans text-xxs leading-relaxed italic">
                "{customText}"
              </p>
              <p className="text-slate-550 text-[10px] md:text-xs font-sans leading-relaxed">
                Sob tutela responsável de <span className="underline font-semibold text-slate-800">{userEmail.split('@')[0]}</span>, provou sua maestria na fixação do banheiro canino oficial através de reforço positivo de vanguarda e respeito mútuo à família humana.
              </p>
            </div>

            {/* Linha 4: Assinaturas e Selo */}
            <div className="flex items-end justify-between px-4 pt-4 border-t border-slate-200/40 mt-3">
              {/* Assinatura Tutor */}
              <div className="text-center w-1/3 space-y-1">
                <div className="h-5 flex items-center justify-center">
                  <span className="text-xxs font-serif italic text-slate-500">Corretor Canino</span>
                </div>
                <div className="border-t border-slate-350 w-full" />
                <span className="text-xxxxx text-slate-400 font-mono uppercase block">Tutor Responsável</span>
              </div>

              {/* Selo Principal */}
              <div className="w-1/3 flex flex-col items-center justify-center -mb-2">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-amber-500 border-4 border-white flex items-center justify-center shadow-md relative group select-none">
                  <div className="absolute inset-0 rounded-full border border-amber-700/20" />
                  <Award className="w-6 h-6 md:w-8 md:h-8 text-white animate-pulse" />
                  <span className="absolute -bottom-2.5 text-xxxxx font-mono font-bold bg-slate-900 text-white px-1.5 py-0.5 rounded tracking-wide uppercase shadow-subtle truncate max-w-[80px]">
                    {badgeType === 'gold_paw' 
                      ? 'PATA DE OURO' 
                      : badgeType === 'elite_warrior' 
                      ? 'ELITE PATAS' 
                      : badgeType === 'sausage_enjoyer' 
                      ? 'VIP SALSICHA' 
                      : 'EMBAIXADOR'}
                  </span>
                </div>
              </div>

              {/* Assinatura Direção */}
              <div className="text-center w-1/3 space-y-1">
                <div className="h-5 flex items-center justify-center">
                  <span className="text-xxs font-serif italic font-semibold text-amber-750">PatasExpert™</span>
                </div>
                <div className="border-t border-slate-350 w-full" />
                <span className="text-xxxxx text-slate-400 font-mono uppercase block">Conselho PatasPro</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Observação sobre como o certificado é elegante */}
      <div className="bg-slate-50 p-4 rounded-xl text-slate-500 flex gap-2 text-xxs font-sans">
        <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0" />
        <span>
          <strong>Dica Ecológica:</strong> Ao imprimir, selecione o tamanho "A4" em modo Horizontal (Paisagem) nas configurações da impressora para melhor enquadramento e salvamento digital.
        </span>
      </div>

    </div>
  );
}
