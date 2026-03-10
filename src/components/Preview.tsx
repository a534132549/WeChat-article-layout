import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Theme } from '../themes';

interface PreviewProps {
  markdown: string;
  theme: Theme;
  baseFontSize: number;
}

export function Preview({ markdown, theme, baseFontSize }: PreviewProps) {
  return (
    <div id="wechat-preview" style={{ ...theme.styles.wrapper, fontSize: `${baseFontSize}px` }}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({node, ...props}) => <h1 style={theme.styles.h1} {...props} />,
          h2: ({node, children, ...props}) => (
            <section style={theme.styles.h2Wrapper || {}}>
              <h2 style={theme.styles.h2} {...props}>{children}</h2>
            </section>
          ),
          h3: ({node, children, ...props}) => (
            <section style={theme.styles.h3Wrapper || {}}>
              <h3 style={theme.styles.h3} {...props}>{children}</h3>
            </section>
          ),
          p: ({node, ...props}) => <p style={theme.styles.p} {...props} />,
          strong: ({node, ...props}) => <strong style={theme.styles.strong} {...props} />,
          em: ({node, ...props}) => <em style={theme.styles.em} {...props} />,
          blockquote: ({node, children, ...props}) => (
            <section style={theme.styles.blockquoteWrapper || {}}>
              <blockquote style={theme.styles.blockquote} {...props}>{children}</blockquote>
            </section>
          ),
          ul: ({node, ...props}) => <ul style={theme.styles.ul} {...props} />,
          ol: ({node, ...props}) => <ol style={theme.styles.ol} {...props} />,
          li: ({node, ...props}) => <li style={theme.styles.li} {...props} />,
          code: ({node, className, ...props}: any) => {
            const isInline = !className;
            return <code style={isInline ? theme.styles.code : { fontFamily: theme.styles.code.fontFamily, color: 'inherit' }} className={className} {...props} />;
          },
          pre: ({node, ...props}) => <pre style={theme.styles.pre} {...props} />,
          a: ({node, ...props}) => <a style={theme.styles.a} {...props} />,
          hr: ({node, ...props}) => <hr style={theme.styles.hr} {...props} />,
          img: ({node, ...props}) => <img style={theme.styles.img} {...props} />,
          table: ({node, ...props}) => <table style={theme.styles.table} {...props} />,
          th: ({node, ...props}) => <th style={theme.styles.th} {...props} />,
          td: ({node, ...props}) => <td style={theme.styles.td} {...props} />,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
