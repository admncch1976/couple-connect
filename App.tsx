
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Heart, 
  Sparkles, 
  Home, 
  CheckCircle, 
  Copy, 
  ArrowRight,
  Plus,
  Trash2,
  Clock,
  Search,
  MessageCircle,
  ChevronRight,
  BrainCircuit,
  Calendar,
  Zap,
  Star
} from 'lucide-react';
import { View, HomeTab, CheckInModel, JoyPlan, Turn, AIInsight, DateIdea } from './types';
import { CHECKIN_MODELS, JOY_SUGGESTIONS } from './constants';
import { geminiService } from './geminiService';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [homeTab, setHomeTab] = useState<HomeTab>('checkins');
  
  // Check-in State
  const [selectedModel, setSelectedModel] = useState<CheckInModel | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [copied, setCopied] = useState(false);
  const [turn, setTurn] = useState<Turn>('neutral');
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  // Joy/Planning State
  const [joyTimeframe, setJoyTimeframe] = useState('Weekly');
  const [joyPlans, setJoyPlans] = useState<Record<string, JoyPlan[]>>({
    'Daily': [], 'Weekly': [], 'Monthly': [], 'Annually': [], '5 Years': []
  });
  const [joyInput, setJoyInput] = useState('');
  const [joyWhen, setJoyWhen] = useState('');
  const [aiDateSuggestions, setAiDateSuggestions] = useState<DateIdea[]>([]);
  const [loadingDates, setLoadingDates] = useState(false);

  // Coach State
  const [coachInput, setCoachInput] = useState('');
  const [coachResponse, setCoachResponse] = useState<string | null>(null);
  const [loadingCoach, setLoadingCoach] = useState(false);

  // --- Handlers ---

  const startCheckIn = (model: CheckInModel) => {
    setSelectedModel(model);
    setCurrentStepIndex(0);
    setNotes({});
    setTurn('neutral');
    setInsight(null);
    setCurrentView('checkin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextStep = async () => {
    if (!selectedModel) return;
    if (currentStepIndex < selectedModel.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setTurn('neutral');
    } else {
      setCurrentView('summary');
      if (Object.keys(notes).length > 0) {
        setLoadingInsight(true);
        try {
          const res = await geminiService.analyzeCheckIn(selectedModel.acronym, notes);
          setInsight(res);
        } catch (error) {
          console.error("Failed to fetch insight", error);
        } finally {
          setLoadingInsight(false);
        }
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
      setTurn('neutral');
    } else {
      setCurrentView('home');
      setSelectedModel(null);
    }
  };

  const addJoyPlan = (activity: string, time: string) => {
    if (!activity) return;
    const newPlan: JoyPlan = { id: Date.now(), activity, time };
    setJoyPlans(prev => ({
      ...prev,
      [joyTimeframe]: [...prev[joyTimeframe], newPlan]
    }));
    setJoyInput('');
    setJoyWhen('');
  };

  const removeJoyPlan = (id: number) => {
    setJoyPlans(prev => ({
      ...prev,
      [joyTimeframe]: prev[joyTimeframe].filter(p => p.id !== id)
    }));
  };

  const fetchAIDateIdeas = async () => {
    setLoadingDates(true);
    try {
      const ideas = await geminiService.suggestDateIdeas(joyTimeframe);
      setAiDateSuggestions(ideas);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingDates(false);
    }
  };

  const askCoach = async () => {
    if (!coachInput.trim()) return;
    setLoadingCoach(true);
    try {
      const res = await geminiService.getCoachAdvice(coachInput);
      setCoachResponse(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingCoach(false);
    }
  };

  const copySummary = () => {
    if (!selectedModel) return;
    const date = new Date().toLocaleDateString();
    let text = `Relationship Check-In (${selectedModel.acronym}) - ${date}\n\n`;
    
    selectedModel.steps.forEach((step, index) => {
      text += `${step.letter} - ${step.word}: ${step.question}\n`;
      text += notes[index] ? `Note: ${notes[index]}\n\n` : `(No notes)\n\n`;
    });

    if (insight) {
      text += `--- AI INSIGHT ---\n`;
      text += `Mood: ${insight.mood}\n`;
      text += `Encouragement: ${insight.encouragement}\n`;
      text += `Suggested Focus: ${insight.suggestedFocus}\n`;
    }

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const goHome = () => {
    setCurrentView('home');
    setSelectedModel(null);
    setCurrentStepIndex(0);
    setNotes({});
    setTurn('neutral');
    setInsight(null);
    setCoachResponse(null);
    setCoachInput('');
  };

  // --- Components ---

  const renderHome = () => (
    <div className="max-w-2xl mx-auto px-4 py-8 pb-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl serif text-teal-900 mb-3 italic">Couple-Connect</h1>
        <p className="text-teal-600 font-medium">Build a stronger union, one intentional moment at a time.</p>
        
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-teal-100 max-w-sm mx-auto mt-8">
          <button
            onClick={() => setHomeTab('checkins')}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${
              homeTab === 'checkins' 
                ? 'bg-teal-600 text-white shadow-md' 
                : 'text-teal-600 hover:bg-teal-50'
            }`}
          >
            Check-Ins
          </button>
          <button
            onClick={() => setHomeTab('joy')}
            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${
              homeTab === 'joy' 
                ? 'bg-pink-600 text-white shadow-md' 
                : 'text-pink-600 hover:bg-pink-50'
            }`}
          >
            Joy Planner
          </button>
        </div>
      </div>

      {homeTab === 'checkins' ? (
        <div className="grid gap-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-2 mb-2 px-1">
            <Heart className="text-pink-500" size={18} fill="currentColor" />
            <h2 className="text-lg font-bold text-teal-900">Choose your rhythm</h2>
          </div>
          {CHECKIN_MODELS.map((model) => (
            <button
              key={model.id}
              onClick={() => startCheckIn(model)}
              className="group relative bg-white p-6 rounded-3xl shadow-sm shadow-teal-100/50 border border-teal-100/60 hover:shadow-xl hover:-translate-y-1 transition-all text-left flex items-start gap-5"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${model.color} shadow-inner`}>
                {model.emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-extrabold text-xl text-teal-900 tracking-tight">{model.acronym}</h3>
                  {model.recommended && (
                    <span className="bg-teal-900 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-tighter">
                      {model.recommended}
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-teal-600/90 mb-1.5">{model.title}</p>
                <p className="text-sm text-slate-500 leading-relaxed max-w-[90%]">{model.description}</p>
              </div>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all text-teal-300 transform translate-x-2 group-hover:translate-x-0">
                <ChevronRight size={28} />
              </div>
            </button>
          ))}
          
          <button 
            onClick={() => setCurrentView('coach')}
            className="mt-6 p-6 rounded-3xl bg-gradient-to-br from-teal-600 to-emerald-700 text-white shadow-lg flex items-center gap-6 hover:brightness-110 transition-all group"
          >
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <BrainCircuit size={32} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-extrabold">Couple-Connect AI Coach</h3>
              <p className="text-teal-100 text-sm opacity-90">Get personalized advice or fresh prompts from a wise AI mentor.</p>
            </div>
            <ArrowRight className="ml-auto opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      ) : (
        renderJoyPlanner()
      )}
    </div>
  );

  const renderJoyPlanner = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex overflow-x-auto pb-6 gap-3 no-scrollbar">
        {['Daily', 'Weekly', 'Monthly', 'Annually', '5 Years'].map(tf => (
          <button
            key={tf}
            onClick={() => {
                setJoyTimeframe(tf);
                setAiDateSuggestions([]);
            }}
            className={`px-6 py-2.5 rounded-2xl whitespace-nowrap text-sm font-bold transition-all border shadow-sm ${
              joyTimeframe === tf
                ? 'bg-pink-600 text-white border-pink-500'
                : 'bg-white text-slate-500 border-teal-100 hover:bg-teal-50'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-teal-100/50 border border-teal-100/60 p-8 mb-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600">
              <Sparkles size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-teal-900 tracking-tight">Plan {joyTimeframe} Joy</h2>
              <p className="text-sm text-slate-500">Intention turns ordinary days into memories.</p>
            </div>
          </div>
          <button 
            onClick={fetchAIDateIdeas}
            disabled={loadingDates}
            className="p-3 bg-teal-50 text-teal-700 rounded-2xl hover:bg-teal-100 transition-all disabled:opacity-50"
            title="Surprise me with AI Date Ideas"
          >
            {loadingDates ? <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent animate-spin rounded-full"></div> : <Zap size={20} fill="currentColor" />}
          </button>
        </div>

        <div className="space-y-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <input 
                type="text" 
                value={joyInput}
                onChange={(e) => setJoyInput(e.target.value)}
                placeholder="What activity?"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 pl-12 text-slate-700 focus:outline-none focus:ring-4 focus:ring-pink-100 transition-all font-medium"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
            <div className="relative">
              <input 
                type="text" 
                value={joyWhen}
                onChange={(e) => setJoyWhen(e.target.value)}
                placeholder="When? (e.g. Saturday)"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 pl-12 text-slate-700 focus:outline-none focus:ring-4 focus:ring-pink-100 transition-all font-medium"
              />
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>
          <button
            onClick={() => addJoyPlan(joyInput, joyWhen)}
            disabled={!joyInput}
            className="w-full py-4 rounded-2xl font-extrabold text-white bg-teal-800 hover:bg-teal-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center gap-2 text-lg"
          >
            <Plus size={22} />
            Add to Life
          </button>
        </div>

        {aiDateSuggestions.length > 0 && (
          <div className="mb-8 p-6 bg-teal-50/50 rounded-3xl border border-teal-100 animate-in zoom-in-95 duration-300">
            <h3 className="text-teal-900 font-bold mb-4 flex items-center gap-2">
              <Star className="text-yellow-500" size={18} fill="currentColor" />
              AI Suggestions
            </h3>
            <div className="space-y-3">
              {aiDateSuggestions.map((idea, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setJoyInput(idea.title);
                    setJoyWhen('');
                  }}
                  className="w-full text-left p-4 bg-white rounded-2xl border border-teal-100 hover:border-teal-300 hover:shadow-md transition-all group"
                >
                  <div className="font-bold text-teal-800 group-hover:text-teal-600">{idea.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{idea.description}</div>
                  <div className="text-[10px] text-pink-600 font-bold uppercase tracking-wider mt-1.5">Why: {idea.whyItWorks}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">Suggestions</p>
          <div className="flex flex-wrap gap-2.5">
            {JOY_SUGGESTIONS[joyTimeframe]?.map((sugg, idx) => (
              <button
                key={idx}
                onClick={() => setJoyInput(sugg)}
                className="px-4 py-2 bg-pink-50 text-pink-700 text-sm font-bold rounded-xl hover:bg-pink-100 transition-colors border border-pink-100 shadow-sm"
              >
                {sugg}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {joyPlans[joyTimeframe].length > 0 && (
          <h3 className="font-black text-teal-900 px-1 uppercase tracking-tighter text-sm">Your {joyTimeframe} Commitment</h3>
        )}
        {joyPlans[joyTimeframe].length === 0 ? (
          <div className="text-center py-16 bg-white/40 rounded-[2.5rem] border-2 border-dashed border-teal-200">
            <p className="text-teal-400 font-bold">No commitments yet. Add some joy!</p>
          </div>
        ) : (
          joyPlans[joyTimeframe].map(plan => (
            <div key={plan.id} className="bg-white p-5 rounded-3xl shadow-sm border border-teal-100 flex items-center justify-between group hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <p className="font-bold text-teal-900 text-lg">{plan.activity}</p>
                  {plan.time && (
                    <p className="text-sm text-pink-500 font-bold flex items-center gap-1.5 mt-0.5">
                      <Calendar size={14} /> {plan.time}
                    </p>
                  )}
                </div>
              </div>
              <button 
                onClick={() => removeJoyPlan(plan.id)}
                className="text-slate-200 hover:text-red-500 transition-all p-3 hover:bg-red-50 rounded-2xl"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );

  const renderCheckIn = () => {
    if (!selectedModel) return null;
    const step = selectedModel.steps[currentStepIndex];
    const progress = ((currentStepIndex + 1) / selectedModel.steps.length) * 100;
    const isLastStep = currentStepIndex === selectedModel.steps.length - 1;

    let cardClasses = 'bg-teal-900 border-teal-800 shadow-teal-900/20';
    let textColor = 'text-white';
    let subTextColor = 'text-teal-400';
    let iconBg = 'bg-teal-800 text-teal-200';
    
    if (turn === 'husband') {
      cardClasses = 'bg-teal-700 border-teal-600 shadow-teal-700/30';
      iconBg = 'bg-teal-800/50 text-white';
    } else if (turn === 'wife') {
      cardClasses = 'bg-pink-600 border-pink-500 shadow-pink-600/30';
      iconBg = 'bg-pink-700/50 text-white';
    }

    return (
      <div className="max-w-xl mx-auto px-4 py-10 flex flex-col min-h-screen">
        <div className="flex items-center justify-between mb-10">
          <button 
            onClick={goHome}
            className="p-3 text-teal-500 hover:text-teal-700 bg-white shadow-sm border border-teal-100 rounded-2xl transition-all"
          >
            <Home size={22} />
          </button>
          <div className="text-sm font-black text-teal-900 uppercase tracking-widest">
            {selectedModel.acronym} Flow
          </div>
          <div className="w-12" />
        </div>

        <div className="w-full h-3 bg-teal-100 rounded-full mb-12 overflow-hidden shadow-inner">
          <div 
            className={`h-full transition-all duration-700 ease-out bg-gradient-to-r from-pink-500 to-teal-500`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className={`rounded-[3rem] shadow-2xl p-10 text-center relative overflow-hidden transition-all duration-500 border-4 ${cardClasses}`}>
            <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center text-2xl font-black mb-6 transition-all ${iconBg} shadow-lg`}>
              {step.letter}
            </div>
            
            <h2 className={`text-xs font-black uppercase tracking-[0.3em] mb-8 transition-colors ${subTextColor}`}>{step.word}</h2>
            
            <div className="mb-10">
              <div className="text-7xl mb-8 animate-bounce">
                {step.emoji}
              </div>
              <p className={`text-3xl md:text-4xl leading-tight font-black serif italic transition-colors ${textColor}`}>
                "{step.question}"
              </p>
            </div>

            <div className="flex justify-center gap-4 mb-10">
              <button
                onClick={() => setTurn('husband')}
                className={`px-6 py-3 rounded-2xl text-sm font-black transition-all border-2 ${
                  turn === 'husband' 
                    ? 'bg-white text-teal-800 border-white scale-110 shadow-xl' 
                    : 'bg-white/10 text-white/70 border-white/20 hover:bg-white/20'
                }`}
              >
                👨 Husband
              </button>
              <button
                onClick={() => setTurn('wife')}
                className={`px-6 py-3 rounded-2xl text-sm font-black transition-all border-2 ${
                  turn === 'wife' 
                    ? 'bg-white text-pink-600 border-white scale-110 shadow-xl' 
                    : 'bg-white/10 text-white/70 border-white/20 hover:bg-white/20'
                }`}
              >
                👩 Wife
              </button>
            </div>

            <div className="text-left">
              <label className={`text-[10px] font-black uppercase tracking-widest mb-3 block ml-2 transition-colors ${subTextColor}`}>
                Shared Reflections (Optional)
              </label>
              <textarea
                value={notes[currentStepIndex] || ''}
                onChange={(e) => setNotes({ ...notes, [currentStepIndex]: e.target.value })}
                placeholder="Capture a highlight or a goal..."
                className="w-full bg-white/10 border-2 border-white/10 rounded-3xl p-6 text-white placeholder:text-white/30 focus:outline-none focus:bg-white/20 focus:border-white/30 transition-all resize-none h-40 font-medium"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex gap-5">
          <button
            onClick={handlePrevStep}
            className="flex-1 py-5 rounded-3xl font-extrabold text-teal-700 bg-white border-2 border-teal-100 hover:bg-teal-50 transition-all shadow-sm"
          >
            Previous
          </button>
          <button
            onClick={handleNextStep}
            className={`flex-1 py-5 rounded-3xl font-extrabold text-white shadow-xl shadow-teal-900/10 flex items-center justify-center gap-2 transition-all active:scale-95 ${selectedModel.buttonColor} text-lg`}
          >
            {isLastStep ? 'Complete' : 'Next Step'}
            {isLastStep ? <CheckCircle size={24} /> : <ArrowRight size={24} />}
          </button>
        </div>
      </div>
    );
  };

  const renderSummary = () => {
    if (!selectedModel) return null;
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 min-h-screen flex flex-col">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-br from-teal-400 to-teal-600 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-2xl rotate-3">
            <CheckCircle size={48} />
          </div>
          <h1 className="text-4xl serif text-teal-900 italic font-bold mb-3">Stronger Together</h1>
          <p className="text-teal-600 font-medium max-w-sm mx-auto">Great job investing in your union today. Here is your shared reflection.</p>
        </div>

        {insight && (
          <div className="mb-10 bg-gradient-to-br from-pink-50 to-teal-50 p-8 rounded-[3rem] border-2 border-white shadow-xl animate-in fade-in zoom-in duration-1000">
            <div className="flex items-center gap-3 mb-6">
                <BrainCircuit className="text-teal-700" size={24} />
                <h3 className="font-black text-teal-900 uppercase tracking-tighter text-xl">Couple-Connect AI Insights</h3>
            </div>
            <div className="space-y-6">
                <div>
                    <label className="text-[10px] font-black uppercase text-teal-500 tracking-widest block mb-2">Current Tone</label>
                    <p className="text-teal-900 font-bold text-lg">{insight.mood}</p>
                </div>
                <div>
                    <label className="text-[10px] font-black uppercase text-pink-500 tracking-widest block mb-2">Encouragement</label>
                    <p className="text-slate-700 leading-relaxed italic">"{insight.encouragement}"</p>
                </div>
                <div className="p-4 bg-white/60 rounded-2xl border border-teal-100">
                    <label className="text-[10px] font-black uppercase text-teal-500 tracking-widest block mb-1">Weekly Focus</label>
                    <p className="text-teal-900 font-extrabold">{insight.suggestedFocus}</p>
                </div>
            </div>
          </div>
        )}

        {loadingInsight && (
            <div className="mb-10 bg-white p-10 rounded-[3rem] border-2 border-teal-50 text-center">
                <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent animate-spin rounded-full mx-auto mb-4"></div>
                <p className="text-teal-600 font-bold">AI is reflecting on your check-in...</p>
            </div>
        )}

        <div className="bg-white rounded-[3rem] shadow-2xl shadow-teal-100/50 border border-teal-100 overflow-hidden mb-12">
          <div className="p-8 bg-teal-50/50 border-b border-teal-100 flex items-center justify-between">
            <h3 className="font-black text-teal-900 tracking-tight text-xl">{selectedModel.acronym} Summary</h3>
            <button 
              onClick={copySummary}
              className="px-5 py-2.5 bg-white text-teal-600 hover:text-teal-900 flex items-center gap-2.5 text-sm font-black rounded-2xl transition-all shadow-sm border border-teal-100"
            >
              {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy Flow'}
            </button>
          </div>
          <div className="divide-y divide-teal-50">
            {selectedModel.steps.map((step, idx) => (
              <div key={idx} className="p-8 hover:bg-teal-50/20 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black ${selectedModel.color} shadow-sm`}>
                    {step.letter}
                  </span>
                  <span className="font-extrabold text-teal-900 text-lg uppercase tracking-tight">{step.word}</span>
                </div>
                <p className="text-sm text-slate-500 mb-4 font-medium italic">"{step.question}"</p>
                {notes[idx] ? (
                  <div className="bg-teal-50/70 p-5 rounded-2xl text-teal-900 font-bold border border-teal-100 shadow-inner">
                    {notes[idx]}
                  </div>
                ) : (
                  <p className="text-xs text-slate-300 font-bold uppercase tracking-widest">No reflections captured</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-auto pb-12">
          <button
            onClick={goHome}
            className="w-full py-5 rounded-[2rem] font-black text-white bg-teal-900 hover:bg-black transition-all shadow-2xl text-xl flex items-center justify-center gap-3"
          >
            Back to Dashboard <ArrowRight size={24} />
          </button>
        </div>
      </div>
    );
  };

  const renderCoach = () => (
    <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col min-h-screen animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-10">
          <button onClick={goHome} className="p-3 bg-white text-teal-700 rounded-2xl border border-teal-100 shadow-sm"><Home size={24}/></button>
          <h1 className="text-3xl serif italic text-teal-900">AI Relationship Coach</h1>
      </div>

      <div className="bg-white rounded-[3rem] p-10 shadow-2xl border border-teal-100 mb-10">
        <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><BrainCircuit size={32} /></div>
            <div>
                <h3 className="text-xl font-black text-teal-900">How can I support you?</h3>
                <p className="text-sm text-slate-500 font-medium">Ask about communication, boundaries, intimacy, or prompts for a date night.</p>
            </div>
        </div>

        <textarea 
            value={coachInput}
            onChange={(e) => setCoachInput(e.target.value)}
            placeholder="e.g., 'How can we talk about finances without it leading to an argument?'"
            className="w-full h-40 bg-teal-50/50 border-2 border-teal-100 rounded-[2rem] p-8 text-teal-900 placeholder:text-teal-300 focus:outline-none focus:ring-4 focus:ring-teal-100 transition-all font-bold text-lg mb-6 resize-none"
        />

        <button 
            onClick={askCoach}
            disabled={loadingCoach || !coachInput.trim()}
            className="w-full py-5 rounded-[2rem] bg-teal-900 text-white font-black text-xl hover:bg-black transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl"
        >
            {loadingCoach ? 'Seeking Wisdom...' : 'Ask Couple-Connect AI Coach'}
            <MessageCircle size={24} fill="currentColor" />
        </button>
      </div>

      {coachResponse && (
          <div className="bg-white p-10 rounded-[3rem] border-4 border-teal-100 shadow-2xl animate-in slide-in-from-bottom-6 duration-500 relative">
             <div className="absolute -top-5 left-10 px-6 py-2 bg-teal-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-full shadow-lg">Couple-Connect AI Wisdom</div>
             <p className="text-teal-900 text-xl font-bold leading-relaxed whitespace-pre-wrap">{coachResponse}</p>
             <div className="mt-8 flex justify-end">
                <button onClick={() => { setCoachResponse(null); setCoachInput(''); }} className="text-teal-500 font-black text-xs uppercase tracking-widest hover:text-teal-800 transition-colors">Dismiss</button>
             </div>
          </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-teal-50 selection:bg-pink-100 selection:text-teal-900">
      {currentView === 'home' && renderHome()}
      {currentView === 'checkin' && renderCheckIn()}
      {currentView === 'summary' && renderSummary()}
      {currentView === 'coach' && renderCoach()}

      {/* Persistent Bottom Nav (Mobile Only Feel) */}
      {currentView === 'home' && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm bg-teal-900/90 backdrop-blur-xl p-3 rounded-full flex justify-around items-center shadow-2xl border border-white/20 z-50">
          <button onClick={() => setHomeTab('checkins')} className={`p-4 rounded-full transition-all ${homeTab === 'checkins' ? 'bg-white text-teal-900 scale-110 shadow-lg' : 'text-white/60 hover:text-white'}`}>
            <Heart size={24} fill={homeTab === 'checkins' ? "currentColor" : "none"} />
          </button>
          <button onClick={() => setHomeTab('joy')} className={`p-4 rounded-full transition-all ${homeTab === 'joy' ? 'bg-white text-teal-900 scale-110 shadow-lg' : 'text-white/60 hover:text-white'}`}>
            <Sparkles size={24} fill={homeTab === 'joy' ? "currentColor" : "none"} />
          </button>
          <button onClick={() => setCurrentView('coach')} className="p-4 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all">
            <BrainCircuit size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
