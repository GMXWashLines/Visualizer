
import type { Config } from 'tailwindcss'
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}','./data/**/*.{ts,tsx}'],
theme:{extend:{colors:{gmx:{blue:'#2563eb',grey:'#64748b',bg:'#ffffff'}},boxShadow:{soft:'0 8px 24px rgba(0,0,0,0.08)'},borderRadius:{'2xl':'1rem'}}},plugins:[]} satisfies Config
