import { Check, Copy, Trash2, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Theme, themes } from '../themes';

interface ToolbarProps {
  selectedThemeId: string;
  onThemeChange: (themeId: string) => void;
  onClear: () => void;
  baseFontSize: number;
  onFontSizeChange: (size: number) => void;
}

export function Toolbar({ selectedThemeId, onThemeChange, onClear, baseFontSize, onFontSizeChange }: ToolbarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const previewEl = document.getElementById('wechat-preview');
    if (!previewEl) return;

    try {
      const html = `<section data-wechat-format="true">${previewEl.outerHTML}</section>`;
      const text = previewEl.innerText;
      
      if (navigator.clipboard && window.ClipboardItem) {
        const clipboardItem = new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([text], { type: 'text/plain' }),
        });
        await navigator.clipboard.write([clipboardItem]);
      } else {
        // Fallback for older browsers
        const tempEl = document.createElement('div');
        tempEl.innerHTML = html;
        tempEl.style.position = 'absolute';
        tempEl.style.left = '-9999px';
        document.body.appendChild(tempEl);
        
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(tempEl);
        selection?.removeAllRanges();
        selection?.addRange(range);
        
        document.execCommand('copy');
        
        document.body.removeChild(tempEl);
        selection?.removeAllRanges();
      }
      
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
      alert('复制失败，请尝试手动全选右侧预览区进行复制。');
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm z-10 relative">
      <div className="flex items-center space-x-6">
        <h1 className="text-xl font-bold text-gray-800">公众号排版助手</h1>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">主题：</span>
          <div className="flex space-x-2">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => onThemeChange(theme.id)}
                className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                  selectedThemeId === theme.id
                    ? 'bg-indigo-100 text-indigo-700 font-medium border border-indigo-200'
                    : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {theme.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2 border-l border-gray-200 pl-6">
          <span className="text-sm text-gray-500">字号：</span>
          <div className="flex items-center space-x-1 bg-gray-50 border border-gray-200 rounded-md p-0.5">
            <button
              onClick={() => onFontSizeChange(Math.max(12, baseFontSize - 1))}
              className="p-1 hover:bg-gray-200 rounded text-gray-600"
              title="减小字号"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium w-6 text-center text-gray-700">{baseFontSize}</span>
            <button
              onClick={() => onFontSizeChange(Math.min(24, baseFontSize + 1))}
              className="p-1 hover:bg-gray-200 rounded text-gray-600"
              title="增大字号"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button
          onClick={onClear}
          className="flex items-center px-3 py-1.5 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors border border-transparent hover:border-red-200"
        >
          <Trash2 className="w-4 h-4 mr-1.5" />
          清空
        </button>
        <button
          onClick={handleCopy}
          className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors shadow-sm ${
            copied
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-1.5" />
              已复制
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-1.5" />
              一键复制到公众号
            </>
          )}
        </button>
      </div>
    </div>
  );
}
