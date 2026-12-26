import { Prism } from 'prism-react-renderer'

// prism-react-renderer has no Dart. The samples of the Flutter package need these few rules.
Prism.languages.dart = {
    comment: [/\/\/.*/, { pattern: /\/\*[\s\S]*?\*\//, greedy: true }],
    string: { pattern: /r?(["'])(?:\\.|(?!\1)[^\\\r\n])*\1/, greedy: true },
    annotation: { pattern: /@\w+/, alias: 'function' },
    keyword:
        /\b(?:abstract|as|async|await|break|case|catch|class|const|continue|default|do|else|enum|export|extends|extension|false|final|finally|for|get|if|implements|import|in|is|late|mixin|new|null|on|required|return|sealed|set|static|super|switch|this|throw|true|try|typedef|var|void|when|while|with|yield)\b/,
    'class-name': /\b[A-Z]\w*\b/,
    function: /\b[a-z_]\w*(?=\()/,
    number: /\b(?:0x[\da-f]+|\d+(?:\.\d+)?)\b/i,
    operator: /=>|\?\?=?|\?\.|\.{2,3}|[-+*/%<>=!&|^~?]+/,
    punctuation: /[{}[\];(),.:]/,
}

export { Highlight } from 'prism-react-renderer'
