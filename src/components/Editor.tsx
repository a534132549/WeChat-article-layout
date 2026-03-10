import { Wand2 } from 'lucide-react';
import { smartFormat } from '../utils/format';

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function Editor({ value, onChange }: EditorProps) {
  const handleFormat = () => {
    const formatted = smartFormat(value);
    onChange(formatted);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-200 text-sm font-medium text-gray-700 flex justify-between items-center">
        <span>Markdown 内容</span>
        <button
          onClick={handleFormat}
          className="flex items-center text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-2 py-1 rounded transition-colors text-xs"
          title="自动在中英文之间添加空格，并清理多余空行"
        >
          <Wand2 className="w-3.5 h-3.5 mr-1" />
          一键美化
        </button>
      </div>
      <textarea
        className="flex-1 w-full p-4 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm bg-white"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="在此粘贴或输入 Markdown 文本..."
      />
    </div>
  );
}
