import React from 'react';
import { motion } from 'motion/react';
import { Check, X, Sparkles, Zap } from 'lucide-react';

export default function PlansScreen() {
  return (
    <div className="min-h-screen bg-[#050505] text-white py-20 px-4 font-sans selection:bg-purple-500/30">
      <div className="max-w-5xl mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-[0.2em]"
          >
            <Zap className="w-4 h-4" />
            Faça o Upgrade
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 pb-2">
            Planos & Acesso
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Desbloqueie o potencial máximo da sua exploração urbana. 
            Remova as limitações e acesse a verdadeira inteligência hiperlocal.
          </p>
        </div>

        {/* Grid de Planos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Card do Plano Gratuito (Freemium) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 backdrop-blur-md flex flex-col hover:border-zinc-700 transition-colors"
          >
            <h3 className="text-2xl font-bold text-zinc-100 mb-2">Freemium</h3>
            <div className="text-4xl font-black text-white mb-6">
              R$ 0<span className="text-lg text-zinc-500 font-normal">/mês</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-zinc-300">
                <Check className="w-5 h-5 text-zinc-500 shrink-0" />
                <span>Acesso básico ao mapa e locais</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-300">
                <Check className="w-5 h-5 text-zinc-500 shrink-0" />
                <span>Filtros simples de busca</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-500 opacity-60">
                <X className="w-5 h-5 shrink-0" />
                <span>Contém anúncios na plataforma</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-500 opacity-60">
                <X className="w-5 h-5 shrink-0" />
                <span>Sem assistente IA avançado</span>
              </li>
            </ul>
            
            <button className="w-full py-4 rounded-xl font-bold text-zinc-900 bg-zinc-300 hover:bg-white transition-colors">
              Seu Plano Atual
            </button>
          </motion.div>

          {/* Card do Plano Premium (Cyberpunk Glow) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative bg-zinc-950 rounded-3xl p-8 flex flex-col border border-purple-500/50 shadow-[0_0_40px_-10px_rgba(168,85,247,0.5)] overflow-hidden"
          >
            {/* Efeitos de Luz de Fundo */}
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-purple-600/20 blur-[80px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-cyan-600/20 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="absolute top-0 right-8 bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-b-lg uppercase tracking-widest shadow-lg">
              Recomendado
            </div>

            <h3 className="text-2xl font-bold flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-2">
              Premium <Sparkles className="w-5 h-5 text-cyan-400" />
            </h3>
            <div className="text-4xl font-black text-white mb-6">
              R$ 29,90<span className="text-lg text-purple-200/50 font-normal">/mês</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-1 relative z-10">
              <li className="flex items-center gap-3 text-zinc-100">
                <Check className="w-5 h-5 text-purple-400 shrink-0 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <span>Experiência 100% sem anúncios</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-100">
                <Check className="w-5 h-5 text-cyan-400 shrink-0 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                <span>Recursos de IA liberados e ilimitados</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-100">
                <Check className="w-5 h-5 text-purple-400 shrink-0 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <span>Roteiros gerados dinamicamente</span>
              </li>
            </ul>
            
            <button className="relative z-10 w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]">
              Assinar Premium
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}