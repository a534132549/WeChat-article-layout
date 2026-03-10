import { CSSProperties } from 'react';

export interface Theme {
  id: string;
  name: string;
  primaryColor: string;
  styles: {
    wrapper: CSSProperties;
    h1: CSSProperties;
    h2Wrapper?: CSSProperties;
    h2: CSSProperties;
    h3Wrapper?: CSSProperties;
    h3: CSSProperties;
    p: CSSProperties;
    strong: CSSProperties;
    em: CSSProperties;
    blockquoteWrapper?: CSSProperties;
    blockquote: CSSProperties;
    ul: CSSProperties;
    ol: CSSProperties;
    li: CSSProperties;
    code: CSSProperties;
    pre: CSSProperties;
    a: CSSProperties;
    hr: CSSProperties;
    img: CSSProperties;
    table: CSSProperties;
    th: CSSProperties;
    td: CSSProperties;
  };
}

export const themes: Theme[] = [
  {
    id: 'minimalist',
    name: '极简风',
    primaryColor: '#333333',
    styles: {
      wrapper: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#333',
        padding: '10px',
        letterSpacing: '0.03em',
      },
      h1: {
        fontSize: '22px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '2em 0 1em',
        color: '#111',
      },
      h2Wrapper: {
        margin: '2em 0 1em',
      },
      h2: {
        fontSize: '18px',
        fontWeight: 'bold',
        paddingBottom: '0.3em',
        borderBottom: '2px solid #333',
        color: '#222',
        display: 'inline-block',
      },
      h3Wrapper: {
        margin: '1.5em 0 0.8em',
      },
      h3: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#333',
        display: 'inline-block',
      },
      p: {
        margin: '0 0 1.2em',
        textAlign: 'justify',
      },
      strong: {
        fontWeight: 'bold',
        color: '#111',
      },
      em: {
        fontStyle: 'italic',
        color: '#666',
      },
      blockquoteWrapper: {
        margin: '1.5em 0',
      },
      blockquote: {
        padding: '10px 15px',
        borderLeft: '4px solid #ddd',
        backgroundColor: '#f9f9f9',
        color: '#666',
        fontSize: '14px',
        margin: 0,
      },
      ul: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'disc',
      },
      ol: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'decimal',
      },
      li: {
        margin: '0.3em 0',
      },
      code: {
        fontFamily: 'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace',
        backgroundColor: '#f4f4f4',
        padding: '2px 4px',
        borderRadius: '3px',
        fontSize: '13px',
        color: '#d14',
      },
      pre: {
        backgroundColor: '#f6f8fa',
        padding: '16px',
        overflow: 'auto',
        borderRadius: '6px',
        margin: '0 0 1.2em',
      },
      a: {
        color: '#0366d6',
        textDecoration: 'none',
        borderBottom: '1px solid #0366d6',
      },
      hr: {
        border: '0',
        borderTop: '1px solid #eaeaea',
        margin: '2em 0',
      },
      img: {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        margin: '1em auto',
        borderRadius: '4px',
      },
      table: {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0 0 1.2em',
      },
      th: {
        border: '1px solid #dfe2e5',
        padding: '6px 13px',
        fontWeight: 'bold',
        backgroundColor: '#f6f8fa',
      },
      td: {
        border: '1px solid #dfe2e5',
        padding: '6px 13px',
      },
    },
  },
  {
    id: 'tech',
    name: '科技风',
    primaryColor: '#0052D9',
    styles: {
      wrapper: {
        fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif',
        fontSize: '15px',
        lineHeight: '1.75',
        color: '#2c3e50',
        padding: '10px',
      },
      h1: {
        fontSize: '24px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '2em 0 1em',
        color: '#0052D9',
      },
      h2Wrapper: {
        margin: '2em 0 1em',
      },
      h2: {
        fontSize: '18px',
        fontWeight: 'bold',
        padding: '6px 16px',
        backgroundColor: '#f0f5ff',
        borderLeft: '4px solid #0052D9',
        color: '#0052D9',
        borderRadius: '0 4px 4px 0',
        display: 'inline-block',
      },
      h3Wrapper: {
        margin: '1.5em 0 0.8em',
      },
      h3: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#0052D9',
        display: 'inline-block',
      },
      p: {
        margin: '0 0 1.2em',
        textAlign: 'justify',
      },
      strong: {
        fontWeight: 'bold',
        color: '#0052D9',
      },
      em: {
        fontStyle: 'italic',
        color: '#5c6b77',
      },
      blockquoteWrapper: {
        margin: '1.5em 0',
      },
      blockquote: {
        padding: '15px',
        backgroundColor: '#f8f9fa',
        borderLeft: '4px solid #0052D9',
        color: '#5c6b77',
        borderRadius: '0 4px 4px 0',
        margin: 0,
      },
      ul: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'square',
      },
      ol: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'decimal',
      },
      li: {
        margin: '0.3em 0',
      },
      code: {
        fontFamily: '"Fira Code", Consolas, monospace',
        backgroundColor: '#f1f3f5',
        padding: '2px 6px',
        borderRadius: '4px',
        fontSize: '13px',
        color: '#e64980',
      },
      pre: {
        backgroundColor: '#212529',
        color: '#f8f9fa',
        padding: '16px',
        overflow: 'auto',
        borderRadius: '8px',
        margin: '0 0 1.2em',
      },
      a: {
        color: '#0052D9',
        textDecoration: 'none',
      },
      hr: {
        border: '0',
        borderTop: '2px dashed #e9ecef',
        margin: '2em 0',
      },
      img: {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        margin: '1em auto',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      },
      table: {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0 0 1.2em',
      },
      th: {
        border: '1px solid #dee2e6',
        padding: '12px',
        fontWeight: 'bold',
        backgroundColor: '#f8f9fa',
        color: '#0052D9',
      },
      td: {
        border: '1px solid #dee2e6',
        padding: '12px',
      },
    },
  },
  {
    id: 'literary',
    name: '文艺风',
    primaryColor: '#8B5A2B',
    styles: {
      wrapper: {
        fontFamily: '"Noto Serif SC", "Songti SC", serif',
        fontSize: '16px',
        lineHeight: '2',
        color: '#4a4a4a',
        padding: '10px',
        letterSpacing: '0.05em',
      },
      h1: {
        fontSize: '22px',
        fontWeight: 'normal',
        textAlign: 'center',
        margin: '2em 0 1em',
        color: '#8B5A2B',
        letterSpacing: '0.1em',
      },
      h2Wrapper: {
        margin: '2.5em 0 1.5em',
        textAlign: 'center',
      },
      h2: {
        fontSize: '18px',
        fontWeight: 'normal',
        color: '#8B5A2B',
        borderTop: '1px solid #8B5A2B',
        borderBottom: '1px solid #8B5A2B',
        padding: '8px 16px',
        display: 'inline-block',
        letterSpacing: '2px',
      },
      h3Wrapper: {
        margin: '1.5em 0 0.8em',
      },
      h3: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#5c4b3c',
        display: 'inline-block',
      },
      p: {
        margin: '0 0 1.5em',
        textAlign: 'justify',
      },
      strong: {
        fontWeight: 'bold',
        color: '#8B5A2B',
      },
      em: {
        fontStyle: 'italic',
        color: '#888',
      },
      blockquoteWrapper: {
        margin: '1.5em 0',
      },
      blockquote: {
        padding: '20px',
        backgroundColor: '#fdfbf7',
        border: '1px solid #e8e4db',
        color: '#7a7a7a',
        fontStyle: 'italic',
        textAlign: 'center',
        margin: 0,
      },
      ul: {
        margin: '0 0 1.5em',
        paddingLeft: '20px',
        listStyleType: 'circle',
      },
      ol: {
        margin: '0 0 1.5em',
        paddingLeft: '20px',
        listStyleType: 'lower-roman',
      },
      li: {
        margin: '0.5em 0',
      },
      code: {
        fontFamily: 'monospace',
        backgroundColor: '#f4f0ea',
        padding: '2px 4px',
        borderRadius: '2px',
        fontSize: '14px',
        color: '#8B5A2B',
      },
      pre: {
        backgroundColor: '#fdfbf7',
        border: '1px solid #e8e4db',
        padding: '16px',
        overflow: 'auto',
        margin: '0 0 1.5em',
      },
      a: {
        color: '#8B5A2B',
        textDecoration: 'underline',
      },
      hr: {
        border: '0',
        borderTop: '1px solid #e8e4db',
        margin: '2.5em auto',
        width: '50%',
      },
      img: {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        margin: '1.5em auto',
        borderRadius: '2px',
      },
      table: {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0 0 1.5em',
      },
      th: {
        borderBottom: '2px solid #8B5A2B',
        padding: '10px',
        fontWeight: 'normal',
        color: '#8B5A2B',
      },
      td: {
        borderBottom: '1px solid #e8e4db',
        padding: '10px',
      },
    },
  },
  {
    id: 'macaron',
    name: '马卡龙风',
    primaryColor: '#FFB6C1',
    styles: {
      wrapper: {
        fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif',
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#5c5c5c',
        padding: '15px',
        backgroundColor: '#fffaf0',
      },
      h1: {
        fontSize: '22px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '2em 0 1em',
        color: '#ff9aa2',
      },
      h2Wrapper: {
        margin: '2em 0 1em',
        textAlign: 'center',
      },
      h2: {
        fontSize: '18px',
        fontWeight: 'bold',
        padding: '8px 20px',
        backgroundColor: '#ffdac1',
        color: '#d97b82',
        borderRadius: '20px',
        display: 'inline-block',
        boxShadow: '0 4px 6px rgba(255, 218, 193, 0.4)',
      },
      h3Wrapper: {
        margin: '1.5em 0 0.8em',
      },
      h3: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#e2f0cb',
        borderLeft: '4px solid #b5ead7',
        paddingLeft: '10px',
        display: 'inline-block',
      },
      p: {
        margin: '0 0 1.2em',
        textAlign: 'justify',
      },
      strong: {
        fontWeight: 'bold',
        color: '#ff9aa2',
      },
      em: {
        fontStyle: 'italic',
        color: '#c7ceea',
      },
      blockquoteWrapper: {
        margin: '1.5em 0',
      },
      blockquote: {
        padding: '15px',
        backgroundColor: '#f8f8f8',
        borderLeft: '4px solid #ffb7b2',
        color: '#888',
        borderRadius: '0 8px 8px 0',
        margin: 0,
      },
      ul: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'circle',
        color: '#ff9aa2',
      },
      ol: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'decimal',
        color: '#ffb7b2',
      },
      li: {
        margin: '0.3em 0',
        color: '#5c5c5c',
      },
      code: {
        fontFamily: 'monospace',
        backgroundColor: '#e2f0cb',
        padding: '2px 6px',
        borderRadius: '10px',
        fontSize: '13px',
        color: '#8b9a73',
      },
      pre: {
        backgroundColor: '#f8f8f8',
        padding: '16px',
        overflow: 'auto',
        borderRadius: '12px',
        margin: '0 0 1.2em',
        border: '1px solid #e2f0cb',
      },
      a: {
        color: '#b5ead7',
        textDecoration: 'none',
        borderBottom: '1px dashed #b5ead7',
      },
      hr: {
        border: '0',
        borderTop: '2px dotted #ffdac1',
        margin: '2em 0',
      },
      img: {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        margin: '1em auto',
        borderRadius: '16px',
      },
      table: {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0 0 1.2em',
      },
      th: {
        border: '1px solid #ffdac1',
        padding: '10px',
        fontWeight: 'bold',
        backgroundColor: '#fffaf0',
        color: '#d97b82',
      },
      td: {
        border: '1px solid #ffdac1',
        padding: '10px',
      },
    },
  },
  {
    id: 'dark',
    name: '暗黑风',
    primaryColor: '#bb86fc',
    styles: {
      wrapper: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: '15px',
        lineHeight: '1.8',
        color: '#e0e0e0',
        padding: '15px',
        backgroundColor: '#121212',
      },
      h1: {
        fontSize: '22px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '2em 0 1em',
        color: '#ffffff',
      },
      h2Wrapper: {
        margin: '2em 0 1em',
      },
      h2: {
        fontSize: '18px',
        fontWeight: 'bold',
        paddingBottom: '0.3em',
        borderBottom: '1px solid #333333',
        color: '#bb86fc',
        display: 'inline-block',
      },
      h3Wrapper: {
        margin: '1.5em 0 0.8em',
      },
      h3: {
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#03dac6',
        display: 'inline-block',
      },
      p: {
        margin: '0 0 1.2em',
        textAlign: 'justify',
      },
      strong: {
        fontWeight: 'bold',
        color: '#ffffff',
      },
      em: {
        fontStyle: 'italic',
        color: '#aaaaaa',
      },
      blockquoteWrapper: {
        margin: '1.5em 0',
      },
      blockquote: {
        padding: '10px 15px',
        borderLeft: '4px solid #bb86fc',
        backgroundColor: '#1e1e1e',
        color: '#aaaaaa',
        fontSize: '14px',
        margin: 0,
      },
      ul: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'disc',
      },
      ol: {
        margin: '0 0 1.2em',
        paddingLeft: '20px',
        listStyleType: 'decimal',
      },
      li: {
        margin: '0.3em 0',
      },
      code: {
        fontFamily: 'Consolas, Monaco, monospace',
        backgroundColor: '#2c2c2c',
        padding: '2px 4px',
        borderRadius: '3px',
        fontSize: '13px',
        color: '#ff7597',
      },
      pre: {
        backgroundColor: '#1e1e1e',
        padding: '16px',
        overflow: 'auto',
        borderRadius: '6px',
        margin: '0 0 1.2em',
        border: '1px solid #333333',
      },
      a: {
        color: '#bb86fc',
        textDecoration: 'none',
        borderBottom: '1px solid #bb86fc',
      },
      hr: {
        border: '0',
        borderTop: '1px solid #333333',
        margin: '2em 0',
      },
      img: {
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        margin: '1em auto',
        borderRadius: '4px',
        opacity: '0.9',
      },
      table: {
        width: '100%',
        borderCollapse: 'collapse',
        margin: '0 0 1.2em',
      },
      th: {
        border: '1px solid #333333',
        padding: '6px 13px',
        fontWeight: 'bold',
        backgroundColor: '#1e1e1e',
        color: '#ffffff',
      },
      td: {
        border: '1px solid #333333',
        padding: '6px 13px',
      },
    },
  }
];
