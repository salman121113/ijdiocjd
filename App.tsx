/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Home from './components/Home';
import Chat from './components/Chat';
import VoiceChat from './components/VoiceChat';
import { Character } from './types';
import { Menu, MessageSquare, Mic, Home as HomeIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ViewMode = 'home' | 'chat' | 'voice';

export default function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSelectCharacter = (character: Character) => {
    setSelectedCharacter(character);
    setViewMode('chat');
  };

  const handleBackToHome = () => {
    setSelectedCharacter(null);
    setViewMode('home');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-warm-bg text-warm-text relative overflow-hidden">
      {/* Global Menu Button */}
      <button 
        onClick={toggleMenu}
        className="fixed top-6 left-6 z-50 p-3 rounded-2xl bg-black/40 border border-warm-accent/20 text-warm-accent hover:bg-black/60 transition-all backdrop-blur-md"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Side Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-80 bg-warm-bg border-r border-warm-accent/20 z-[70] p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl serif font-bold text-warm-accent italic">Midnight</h2>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-warm-muted hover:text-warm-text">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-4">
                <button
                  onClick={handleBackToHome}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-transparent hover:border-warm-accent/20 hover:bg-white/10 transition-all text-left group"
                >
                  <HomeIcon className="w-6 h-6 text-warm-muted group-hover:text-warm-accent" />
                  <span className="font-bold uppercase tracking-widest text-xs">হোম পেজ</span>
                </button>

                {selectedCharacter && (
                  <>
                    <button
                      onClick={() => { setViewMode('chat'); setIsMenuOpen(false); }}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left group ${viewMode === 'chat' ? 'bg-warm-accent/10 border-warm-accent/40 text-warm-accent' : 'bg-white/5 border-transparent hover:border-warm-accent/20 hover:bg-white/10'}`}
                    >
                      <MessageSquare className="w-6 h-6 text-warm-muted group-hover:text-warm-accent" />
                      <span className="font-bold uppercase tracking-widest text-xs">টেক্সট চ্যাট</span>
                    </button>

                    <button
                      onClick={() => { setViewMode('voice'); setIsMenuOpen(false); }}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left group ${viewMode === 'voice' ? 'bg-warm-accent/10 border-warm-accent/40 text-warm-accent' : 'bg-white/5 border-transparent hover:border-warm-accent/20 hover:bg-white/10'}`}
                    >
                      <Mic className="w-6 h-6 text-warm-muted group-hover:text-warm-accent" />
                      <span className="font-bold uppercase tracking-widest text-xs">ভয়েস চ্যাট</span>
                    </button>
                  </>
                )}
              </nav>

              <div className="mt-auto pt-8 border-t border-warm-accent/10">
                <p className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 text-center">Midnight Passion © 2026</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="h-full">
        {viewMode === 'home' && (
          <Home onSelectCharacter={handleSelectCharacter} />
        )}
        
        {viewMode === 'chat' && selectedCharacter && (
          <Chat 
            character={selectedCharacter} 
            onBack={handleBackToHome} 
          />
        )}

        {viewMode === 'voice' && selectedCharacter && (
          <VoiceChat 
            character={selectedCharacter} 
            onBack={() => setIsMenuOpen(true)}
            onSwitchToChat={() => setViewMode('chat')}
          />
        )}
      </main>
    </div>
  );
}
