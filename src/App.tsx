import { useState } from 'react';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { Toolbar } from './components/Toolbar';
import { themes } from './themes';

const DEFAULT_MARKDOWN = `# 欢迎使用微信公众号排版工具

这是一款帮助你将 **Markdown** 文本一键转换为微信公众号支持的精美排版工具。

## 核心功能

1. **一键排版**：支持多种风格主题切换。
2. **实时预览**：左侧输入，右侧实时显示排版效果。
3. **一键复制**：点击右上角按钮，即可将排版好的内容复制到微信公众号后台。

### 文本样式演示

这是一段普通的文本，其中包含*斜体*、**粗体**以及[超链接](https://mp.weixin.qq.com)。

> 这是一个引用块，通常用于强调某段话，或者引用名人名言。

### 列表演示

* 苹果
* 香蕉
* 橘子

1. 第一步：粘贴 Markdown
2. 第二步：选择主题
3. 第三步：一键复制

### 代码演示

如果你是技术博主，还可以插入代码块：

\`\`\`javascript
function helloWorld() {
  console.log("Hello, WeChat!");
}
\`\`\`

---

快来试试吧！
`;

export default function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);
  const [selectedThemeId, setSelectedThemeId] = useState(themes[0].id);
  const [baseFontSize, setBaseFontSize] = useState(15);

  const selectedTheme = themes.find((t) => t.id === selectedThemeId) || themes[0];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toolbar
        selectedThemeId={selectedThemeId}
        onThemeChange={setSelectedThemeId}
        onClear={() => setMarkdown('')}
        baseFontSize={baseFontSize}
        onFontSizeChange={setBaseFontSize}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left side: Editor */}
        <div className="w-1/2 border-r border-gray-200 bg-white flex flex-col">
          <Editor value={markdown} onChange={setMarkdown} />
        </div>
        
        {/* Right side: Preview */}
        <div className="w-1/2 bg-gray-100 overflow-y-auto p-8 flex justify-center">
          {/* Mobile phone frame simulation */}
          <div className="bg-white shadow-lg rounded-xl w-full max-w-[414px] min-h-[736px] overflow-hidden">
            <Preview markdown={markdown} theme={selectedTheme} baseFontSize={baseFontSize} />
          </div>
        </div>
      </div>
    </div>
  );
}
