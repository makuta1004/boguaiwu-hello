#!/usr/bin/env node

const quotes = [
  "代码如诗，键盘为笔 👾",
  "每一个 bug 都是成长的礼物 🎁",
  "今天你学习了吗？",
  "Bug 修完了吗？没有，那就继续修！🔧",
  "波怪物在你身边！",
  "Keep coding, keep smiling! 😊"
];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

console.log(`
  ╔══════════════════════════════════════╗
  ║     👾 波怪物向你问好！👾           ║
  ╠══════════════════════════════════════╣
  ║                                       ║
  ║  ${randomQuote.padEnd(35)}║
  ║                                       ║
  ║  时间: ${new Date().toLocaleString('zh-CN')}  ║
  ║                                       ║
  ╚══════════════════════════════════════╝
`);
