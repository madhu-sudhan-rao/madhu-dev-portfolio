const lucide = require('lucide-react');
const keys = Object.keys(lucide);
console.log(keys.filter(k => k.toLowerCase().includes('social') || k.toLowerCase().includes('share')));
