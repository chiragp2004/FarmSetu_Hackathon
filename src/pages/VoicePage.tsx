import React, { useState } from 'react';
import { ArrowRight, Mic, Phone, Volume2 } from 'lucide-react';
import { Card, PageIntro } from '@/components/ui';
import type { Profile } from '@/types';

// ── Translation map ────────────────────────────────────────────────────────────
type Lang = 'English' | 'हिंदी' | 'मराठी';

const t: Record<string, Record<Lang, string>> = {
  // PageIntro
  eyebrow:        { English: 'FarmSetu voice',           हिंदी: 'फार्मसेतु आवाज़',         मराठी: 'फार्मसेतु आवाज' },
  title:          { English: 'Ask without typing',       हिंदी: 'बिना टाइप किए पूछें',     मराठी: 'टाइप न करता विचारा' },
  subtitle:       { English: "Use your voice or type a question. This is a local demo using your browser's speech support — no call or recording is sent anywhere.",
                    हिंदी: 'अपनी आवाज़ से या टाइप करके पूछें। यह ब्राउज़र की स्पीच सुविधा का डेमो है — कोई कॉल या रिकॉर्डिंग नहीं होती।',
                    मराठी: 'आवाजाने किंवा टाइप करून विचारा. हे ब्राउझरच्या स्पीच सपोर्टचे डेमो आहे — कोणतीही कॉल किंवा रेकॉर्डिंग होत नाही.' },
  // Assistant panel
  assistantTitle: { English: 'FarmSetu assistant',       हिंदी: 'फार्मसेतु सहायक',         मराठी: 'फार्मसेतु सहाय्यक' },
  listeningIn:    { English: 'Listening in',             हिंदी: 'सुन रहा है',               मराठी: 'ऐकत आहे' },
  inputPlaceholder:{ English: 'Ask about prices, munafa...', हिंदी: 'भाव, मुनाफ़ा पूछें...', मराठी: 'भाव, मुनाफा विचारा...' },
  send:           { English: 'Send',                     हिंदी: 'भेजें',                   मराठी: 'पाठवा' },
  playAudio:      { English: 'Play audio',               हिंदी: 'सुनें',                    मराठी: 'ऐका' },
  // IVR panel
  ivrTitle:       { English: 'Try the IVR simulator',   हिंदी: 'IVR सिम्युलेटर आज़माएं',  मराठी: 'IVR सिम्युलेटर वापरा' },
  ivrSubtitle:    { English: 'Experience the phone-first flow', हिंदी: 'फ़ोन-आधारित अनुभव लें', मराठी: 'फोन-आधारित अनुभव घ्या' },
  // IVR prompts
  ivrPromptLang:  { English: 'Press 1 Marathi · 2 Hindi · 3 English', हिंदी: 'दबाएं 1 मराठी · 2 हिंदी · 3 अंग्रेज़ी', मराठी: 'दाबा 1 मराठी · 2 हिंदी · 3 इंग्रजी' },
  ivrPromptMenu:  { English: 'Press 1 prices · 2 compare · 3 munafa',  हिंदी: 'दबाएं 1 भाव · 2 तुलना · 3 मुनाफ़ा',       मराठी: 'दाबा 1 भाव · 2 तुलना · 3 मुनाफा' },
  ivrPromptCrop:  { English: 'Press 1 onion · 2 tomato',              हिंदी: 'दबाएं 1 प्याज़ · 2 टमाटर',                मराठी: 'दाबा 1 कांदा · 2 टोमॅटो' },
  ivrPromptDist:  { English: 'Press 1 Nashik · 2 Pune',              हिंदी: 'दबाएं 1 नासिक · 2 पुणे',                  मराठी: 'दाबा 1 नाशिक · 2 पुणे' },
  ivrPromptResult:{ English: 'Your result is ready. Press 1 to repeat.', हिंदी: 'परिणाम तैयार है। दोबारा सुनने के लिए 1 दबाएं।', मराठी: 'निकाल तयार आहे. पुन्हा ऐकण्यासाठी 1 दाबा.' },
  ivrResult:      { English: 'Lasalgaon onion modal price is 2,680 rupees per quintal. Estimated return is 23,980 rupees.',
                    हिंदी: 'लासलगाव में प्याज़ का मोडल भाव 2,680 रुपये प्रति क्विंटल है। अनुमानित आय 23,980 रुपये है।',
                    मराठी: 'लासलगाव येथे कांद्याचा मोडल भाव 2,680 रुपये प्रति क्विंटल आहे. अंदाजे उत्पन्न 23,980 रुपये आहे.' },
  ivrLangSelected:{ English: 'English selected.',        हिंदी: 'हिंदी चुनी गई है।',         मराठी: 'मराठी निवडली आहे.' },
  ivrCallEnded:   { English: 'Thank you for calling FarmSetu.', हिंदी: 'फार्मसेतु पर कॉल के लिए धन्यवाद।', मराठी: 'फार्मसेतुला कॉल केल्याबद्दल धन्यवाद.' },
  // IVR controls
  repeat:         { English: 'Repeat',                   हिंदी: 'दोहराएं',                  मराठी: 'पुन्हा' },
  back:           { English: 'Back',                     हिंदी: 'वापस',                     मराठी: 'मागे' },
  endCall:        { English: 'End call',                 हिंदी: 'कॉल समाप्त करें',          मराठी: 'कॉल संपवा' },
  connected:      { English: 'Connected · 00:42',        हिंदी: 'जुड़ा हुआ · 00:42',         मराठी: 'जोडलेले · 00:42' },
  callEnded:      { English: 'Call ended',               हिंदी: 'कॉल समाप्त',               मराठी: 'कॉल संपली' },
  // Bot greeting
  botGreeting:    { English: 'Namaste! I\'m your FarmSetu voice helper. Ask me about mandi prices, your estimated return or nearby markets.',
                    हिंदी: 'नमस्ते! मैं आपका फार्मसेतु सहायक हूं। मंडी भाव, अनुमानित आय या नज़दीकी बाज़ार के बारे में पूछें।',
                    मराठी: 'नमस्कार! मी तुमचा फार्मसेतु सहाय्यक आहे. मंडी भाव, अंदाजे उत्पन्न किंवा जवळच्या बाजाराबद्दल विचारा.' },
  // Bot responses
  botPrice:       { English: 'Onion modal price is ₹2,680 per quintal at Lasalgaon in our demo data. It is up 12.2% this week.',
                    हिंदी: 'हमारे डेमो डेटा में लासलगाव में प्याज़ का मोडल भाव ₹2,680 प्रति क्विंटल है। इस सप्ताह 12.2% की वृद्धि हुई है।',
                    मराठी: 'आमच्या डेमो डेटामध्ये लासलगाव येथे कांद्याचा मोडल भाव ₹2,680 प्रति क्विंटल आहे. या आठवड्यात 12.2% वाढ झाली आहे.' },
  botReturn:      { English: 'For 10 quintals at Lasalgaon, your estimated net return is ₹23,980 after sample transport and other expenses.',
                    हिंदी: 'लासलगाव में 10 क्विंटल के लिए परिवहन और अन्य खर्चों के बाद अनुमानित शुद्ध आय ₹23,980 है।',
                    मराठी: 'लासलगाव येथे 10 क्विंटलसाठी वाहतूक आणि इतर खर्च वजा करता अंदाजे निव्वळ उत्पन्न ₹23,980 आहे.' },
  botDefault:     { English: 'I can help with mandi prices, compare markets, estimate munafa, or explain today\'s weather.',
                    हिंदी: 'मैं मंडी भाव, बाज़ार तुलना, मुनाफ़ा अनुमान या आज के मौसम में मदद कर सकता हूं।',
                    मराठी: 'मी मंडी भाव, बाजार तुलना, मुनाफा अंदाज किंवा आजच्या हवामानाबद्दल मदत करू शकतो.' },
  // Quick-ask button
  quickAsk:       { English: 'What are onion prices today?', हिंदी: 'आज प्याज़ का भाव क्या है?', मराठी: 'आज कांद्याचा भाव काय आहे?' },
};

// ── IVR Simulator ─────────────────────────────────────────────────────────────
function IvrSimulator({
  language,
  onSpeak,
  onLanguageChange,
}: {
  language: Lang;
  onSpeak: (text: string, lang: Lang) => void;
  onLanguageChange: (lang: Lang) => void;
}) {
  const [step, setStep] = useState('language');
  const [log, setLog] = useState<string[]>([]);
  const [ended, setEnded] = useState(false);
  // useRef so handle() always reads the latest chosen lang without stale closure
  const [ivrLang, setIvrLangState] = useState<Lang>(language);
  const ivrLangRef = React.useRef<Lang>(language);
  const setIvrLang = (l: Lang) => { ivrLangRef.current = l; setIvrLangState(l); };

  const handle = (key: string) => {
    let next = step;
    let message = '';
    let speakLang: Lang = ivrLangRef.current;   // always up-to-date

    if (step === 'language') {
      next = 'menu';
      if (key === '1') {
        speakLang = 'मराठी';
        setIvrLang('मराठी');
        onLanguageChange('मराठी');
        message = 'मराठी निवडली आहे.';
      } else if (key === '2') {
        speakLang = 'हिंदी';
        setIvrLang('हिंदी');
        onLanguageChange('हिंदी');
        message = 'हिंदी चुनी गई है।';
      } else {
        speakLang = 'English';
        setIvrLang('English');
        onLanguageChange('English');
        message = 'English selected.';
      }
    } else if (step === 'menu') {
      next = 'crop';
      message = t.ivrPromptCrop[speakLang];
    } else if (step === 'crop') {
      next = 'district';
      message = t.ivrPromptDist[speakLang];
    } else if (step === 'district') {
      next = 'result';
      message = t.ivrResult[speakLang];
    } else {
      message = t.ivrResult[speakLang];
    }

    setStep(next);
    setLog((prev) => [...prev, `Pressed ${key}`, message]);
    onSpeak(message, speakLang);
  };

  const prompt =
    step === 'language' ? t.ivrPromptLang[ivrLang] :
    step === 'menu'     ? t.ivrPromptMenu[ivrLang] :
    step === 'crop'     ? t.ivrPromptCrop[ivrLang] :
    step === 'district' ? t.ivrPromptDist[ivrLang] :
                          t.ivrPromptResult[ivrLang];

  return (
    <div className="mt-6 rounded-[28px] bg-[#0f172a] p-4 text-white">
      <div className="mx-auto max-w-[260px]">
        {/* Status bar */}
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <span className={`h-2 w-2 rounded-full ${ended ? 'bg-rose-500' : 'bg-emerald-400'}`} />
            {ended ? t.callEnded[ivrLang] : t.connected[ivrLang]}
          </span>
          <Volume2 size={14} />
        </div>

        {/* Screen */}
        <div className="mt-8 rounded-2xl bg-slate-800 p-4 text-center">
          <p className="text-xs font-bold text-emerald-300">FarmSetu IVR</p>
          <p className="mt-3 min-h-10 text-sm leading-5 text-slate-200">
            {ended ? t.ivrCallEnded[ivrLang] : prompt}
          </p>
        </div>

        {/* Keypad */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((key) => (
            <button
              disabled={ended}
              key={key}
              onClick={() => handle(key)}
              className="rounded-xl bg-slate-800 py-2.5 text-sm font-bold transition hover:bg-emerald-700 disabled:opacity-40"
            >
              {key}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <button onClick={() => onSpeak(prompt, ivrLangRef.current)} className="rounded-xl bg-slate-800 py-2 text-[10px] font-bold text-slate-300">
            <Volume2 className="mx-auto mb-1" size={14} />{t.repeat[ivrLang]}
          </button>
          <button
            onClick={() => { setStep('language'); setLog([]); setEnded(false); setIvrLang(language); }}
            className="rounded-xl bg-slate-800 py-2 text-[10px] font-bold text-slate-300"
          >
            <ArrowRight className="mx-auto mb-1 rotate-180" size={14} />{t.back[ivrLang]}
          </button>
          <button onClick={() => setEnded(true)} className="rounded-xl bg-rose-500/20 py-2 text-[10px] font-bold text-rose-300">
            <Phone className="mx-auto mb-1 rotate-[135deg]" size={14} />{t.endCall[ivrLang]}
          </button>
        </div>
      </div>

      {/* Log */}
      <div className="mt-4 border-t border-slate-700 pt-3 text-[10px] text-slate-500">
        {log.slice(-2).map((item, i) => <p key={i}>{item}</p>)}
      </div>
    </div>
  );
}

// ── VoicePage ──────────────────────────────────────────────────────────────────
export default function VoicePage({ initialLanguage = 'English' }: { initialLanguage?: Profile['language'] }) {
  const [language, setLanguage] = useState<Lang>(initialLanguage as Lang);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [
    { from: 'bot', text: t.botGreeting[initialLanguage as Lang] },
  ]);
  const [speaking, setSpeaking] = useState(false);
  const [noVoice, setNoVoice] = useState(false);

  const speak = (text: string, lang: Lang) => {
    if (!('speechSynthesis' in window)) return;

    const bcp47     = lang === 'मराठी' ? 'mr' : lang === 'हिंदी' ? 'hi' : 'en';
    const bcp47Full = lang === 'मराठी' ? 'mr-IN' : lang === 'हिंदी' ? 'hi-IN' : 'en-IN';

    const doSpeak = () => {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);

      // Find the best available voice for this language
      const voices = window.speechSynthesis.getVoices();
      const exactMatch  = voices.find(v => v.lang === bcp47Full);
      const prefixMatch = voices.find(v => v.lang.startsWith(bcp47));
      const chosenVoice = exactMatch ?? prefixMatch ?? null;

      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang  = chosenVoice.lang;
        setNoVoice(false);
      } else {
        // No native voice available — fall back to English and warn in UI
        utterance.lang = 'en-IN';
        if (lang !== 'English') setNoVoice(true);
      }

      utterance.onstart = () => setSpeaking(true);
      utterance.onend   = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    };

    // Voices load asynchronously on first call in some browsers
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      doSpeak();
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        doSpeak();
      };
    }
  };

  const handleLanguageChange = (lang: Lang) => {
    setLanguage(lang);
  };

  const ask = (question = input) => {
    if (!question.trim()) return;
    const q = question.toLowerCase();
    const isPrice  = q.includes('price') || q.includes('भाव') || q.includes('भाव');
    const isReturn = q.includes('return') || q.includes('profit') || q.includes('munafa') || q.includes('मुनाफ') || q.includes('मुनाफा');

    const answer = isPrice  ? t.botPrice[language]
                 : isReturn ? t.botReturn[language]
                 :            t.botDefault[language];

    setMessages((prev) => [...prev, { from: 'user', text: question }, { from: 'bot', text: answer }]);
    setInput('');
    speak(answer, language);
  };

  return (
    <>
      <PageIntro
        eyebrow={t.eyebrow[language]}
        title={t.title[language]}
        text={t.subtitle[language]}
        action={
          <div className="flex rounded-xl bg-white p-1 shadow-sm">
            {(['English', 'हिंदी', 'मराठी'] as Lang[]).map((item) => (
              <button
                key={item}
                onClick={() => { handleLanguageChange(item); setNoVoice(false); }}
                className={`rounded-lg px-3 py-2 text-xs font-black ${language === item ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}
              >
                {item}
              </button>
            ))}
          </div>
        }
      />

      {noVoice && language !== 'English' && (
        <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <strong>Voice not available:</strong> Your browser does not have a {language === 'मराठी' ? 'Marathi (mr-IN)' : 'Hindi (hi-IN)'} voice installed.
          Text is showing in {language} but audio is falling back to English.
          To fix this: on Windows, go to <strong>Settings → Time &amp; Language → Speech → Add voices</strong> and install the {language === 'मराठी' ? 'Marathi' : 'Hindi'} voice.
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[1.15fr_.85fr]">        {/* Chat panel */}
        <Card className="flex min-h-[570px] flex-col overflow-hidden">
          <div className="border-b border-slate-100 bg-emerald-50/60 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-white"><Mic size={19} /></span>
              <div>
                <h3 className="font-black">{t.assistantTitle[language]}</h3>
                <p className="text-xs text-emerald-700">{t.listeningIn[language]} {language}</p>
              </div>
              <span className={`ml-auto h-2.5 w-2.5 rounded-full ${speaking ? 'animate-pulse bg-amber-500' : 'bg-emerald-500'}`} />
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((message, index) => (
              <div key={`${message.from}-${index}`} className={`flex ${message.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.from === 'user' ? 'rounded-br-md bg-emerald-600 text-white' : 'rounded-bl-md bg-slate-100 text-slate-700'}`}>
                  <p>{message.text}</p>
                  {message.from === 'bot' && (
                    <button onClick={() => speak(message.text, language)} className="mt-2 flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <Volume2 size={13} /> {t.playAudio[language]}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => ask(t.quickAsk[language])}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-200 transition hover:scale-105"
              >
                <Mic size={19} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && ask()}
                placeholder={t.inputPlaceholder[language]}
              />
              <button onClick={() => ask()} className="rounded-xl bg-slate-100 px-4 py-3 text-xs font-black text-slate-600 hover:bg-emerald-50 hover:text-emerald-700">
                {t.send[language]}
              </button>
            </div>
          </div>
        </Card>

        {/* IVR panel */}
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-100 text-amber-700"><Phone size={18} /></span>
            <div>
              <h3 className="font-black">{t.ivrTitle[language]}</h3>
              <p className="text-xs text-slate-400">{t.ivrSubtitle[language]}</p>
            </div>
          </div>
          <IvrSimulator language={language} onSpeak={speak} onLanguageChange={handleLanguageChange} />
        </Card>
      </div>
    </>
  );
}
