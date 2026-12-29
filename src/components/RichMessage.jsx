import React from 'react';

function renderBoldText(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export default function RichMessage({ text }) {
  return (
    <div className="space-y-1.5 whitespace-pre-line">
      {String(text)
        .split('\n')
        .map((line, idx) => (
          <p key={idx} className="leading-relaxed">
            {renderBoldText(line)}
          </p>
        ))}
    </div>
  );
}
