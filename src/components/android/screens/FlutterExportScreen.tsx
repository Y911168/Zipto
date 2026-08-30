import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Code2, 
  Copy, 
  Check, 
  FileCode, 
  Layers, 
  Terminal, 
  Download, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { FLUTTER_CODE_SNIPPETS } from '../../../data/flutterCodeSnippets';

export const FlutterExportScreen: React.FC = () => {
  const { setAndroidScreen, showToast } = useApp();
  const [selectedSnippetId, setSelectedSnippetId] = useState(FLUTTER_CODE_SNIPPETS[0].id);
  const [copied, setCopied] = useState(false);

  const currentSnippet = FLUTTER_CODE_SNIPPETS.find((s) => s.id === selectedSnippetId) || FLUTTER_CODE_SNIPPETS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    showToast(`Copied ${currentSnippet.filename} to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-full pb-20 text-stone-900 bg-stone-900 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#1C1C1C]/95 backdrop-blur-md border-b border-stone-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAndroidScreen('home')}
            className="w-8 h-8 rounded-full bg-stone-800 text-stone-300 flex items-center justify-center hover:bg-stone-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="font-display font-black text-sm text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-[#E23744]" />
              <span>Flutter Architecture Code</span>
            </h2>
            <p className="text-[10px] text-stone-400 font-mono">
              Modular Android screens ready to copy
            </p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="px-3 py-1.5 bg-[#E23744] hover:bg-[#c82b37] text-white font-black text-xs rounded-xl flex items-center gap-1 shadow-xs transition"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Code'}</span>
        </button>
      </div>

      {/* Snippets Navigation Tabs */}
      <div className="p-3 bg-[#0F0F0F] border-b border-stone-800 flex gap-1.5 overflow-x-auto no-scrollbar">
        {FLUTTER_CODE_SNIPPETS.map((snippet) => {
          const isSelected = snippet.id === selectedSnippetId;
          return (
            <button
              key={snippet.id}
              onClick={() => setSelectedSnippetId(snippet.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 shrink-0 ${
                isSelected
                  ? 'bg-[#E23744] text-white shadow-md'
                  : 'bg-[#1C1C1C] text-stone-300 hover:bg-stone-800'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>{snippet.title.split('(')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Code Details & Viewer */}
      <div className="flex-1 p-4 flex flex-col space-y-3">
        <div className="bg-[#1C1C1C] border border-stone-800 rounded-2xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#E23744] font-bold">
              {currentSnippet.filename}
            </span>
            <span className="text-[10px] bg-[#0F0F0F] text-stone-400 px-1.5 py-0.2 rounded uppercase border border-stone-800">
              {currentSnippet.language}
            </span>
          </div>
          <p className="text-[11px] text-stone-400 hidden sm:inline">
            {currentSnippet.description}
          </p>
        </div>

        {/* Code Block */}
        <div className="relative flex-1 bg-[#0F0F0F] border border-stone-800 rounded-2xl p-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-stone-200">
          <pre className="whitespace-pre">
            <code>{currentSnippet.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
