const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    let fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else if (fullPath.endsWith('.html') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      results.push(fullPath);
    }
  });
  return results;
}

const files = walk('./src/app');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  // Değişmesi gereken Tailwind renk mimarileri (Regex Boundaries)
  content = content.replace(/\bbg-space-dark\b/g, 'bg-slate-50 dark:bg-space-dark');
  content = content.replace(/\btext-white\b/g, 'text-slate-800 dark:text-white');
  content = content.replace(/\bbg-white\/5\b/g, 'bg-white/60 dark:bg-white/5');
  content = content.replace(/\bborder-white\/10\b/g, 'border-gray-300 dark:border-white/10');
  content = content.replace(/\bborder-white\/5\b/g, 'border-gray-200 dark:border-white/5');
  content = content.replace(/\btext-gray-400\b/g, 'text-slate-500 dark:text-gray-400');
  content = content.replace(/\btext-gray-300\b/g, 'text-slate-600 dark:text-gray-300');
  content = content.replace(/\btext-gray-500\b/g, 'text-slate-400 dark:text-gray-500');
  content = content.replace(/\bbg-black\/40\b/g, 'bg-white/50 dark:bg-black/40');
  content = content.replace(/\bbg-black\/60\b/g, 'bg-slate-200/50 dark:bg-black/60');
  content = content.replace(/\bbg-black\/80\b/g, 'bg-slate-100/80 dark:bg-black/80');
  content = content.replace(/\btext-black\b/g, 'text-white dark:text-black');
  
  // Custom HEX Glass Panel Backgrounds
  content = content.replace(/bg-\[\#090909\]\/70/g, 'bg-white/80 dark:bg-[#090909]/70');
  content = content.replace(/bg-\[\#050505\]/g, 'bg-white dark:bg-[#050505]');
  
  // Write back if changed
  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
console.log('Tüm componentler Gündüz/Gece moduna uyarlandı!');
