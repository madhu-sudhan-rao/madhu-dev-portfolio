const lucide = require('lucide-react');
const keys = Object.keys(lucide);
console.log('Linkedin' in lucide);
console.log('LinkedinIcon' in lucide);
console.log(keys.filter(k => k.toLowerCase().includes('linkedin')));
