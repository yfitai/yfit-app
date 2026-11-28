import { createRequire } from 'node:module'
import fs from 'node:fs/promises'
import path from 'node:path'
const root='/home/ubuntu/yfit-app-peptide'
const require=createRequire(path.join(root,'package.json'))
const { build }=require('esbuild')
const out='/home/ubuntu/.manus/yfit-medication/peptide-preview'
await fs.mkdir(out,{recursive:true})
const source=`import React from 'react'; import {createRoot} from 'react-dom/client'; import i18next from 'i18next'; import {I18nextProvider} from 'react-i18next'; import resources from './src/lib/i18nResources.js'; import Search from './src/components/MedicationSearch.jsx'; import List from './src/components/MedicationList.jsx';
await i18next.init({lng:'en',fallbackLng:'en',resources,interpolation:{escapeValue:false}});
const user={id:'fictional-preview-user'};
const edit=location.search.includes('edit');
createRoot(document.getElementById('root')).render(<I18nextProvider i18n={i18next}><div className="max-w-4xl mx-auto p-4 bg-white">{edit?<List user={user}/>:<Search user={user}/>}</div></I18nextProvider>);`
await build({stdin:{contents:source,resolveDir:root,loader:'jsx'},bundle:true,platform:'browser',format:'esm',jsx:'automatic',outfile:path.join(out,'preview.js'),plugins:[{name:'fictional-database',setup(b){b.onResolve({filter:/lib\/supabase$/},()=>({path:'fictional',namespace:'fixture'}));b.onLoad({filter:/.*/,namespace:'fixture'},()=>({contents:`export const supabase={from(table){ const q={select(){return q},eq(){return q},order(){return q},then(resolve,reject){return Promise.resolve({data:table==='user_medications'?[{id:'fictional-preview-entry',custom_name:'Example entry — fictional data',category:'supplement',is_supplement:true,dosage:'Example label directions',frequency:'Twice weekly',scheduled_weekdays:[1,4],combination_ingredients:[{name:'Example ingredient A',dosage:'Exact label strength A',medication_id:null},{name:'Example ingredient B',dosage:'Exact label strength B',medication_id:null}],route:'Oral',notes:'Fictional preview only'}]:[],error:null}).then(resolve,reject)}};return q}};`,loader:'js'}))}}]})
const buildAssets='/home/ubuntu/.manus/yfit-medication/peptide-nonrelease-build/assets'
const css=(await fs.readdir(buildAssets)).find(name=>name.startsWith('index-') && name.endsWith('.css'))
await fs.copyFile(path.join(buildAssets,css),path.join(out,'styles.css'))
await fs.writeFile(path.join(out,'index.html'),'<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/styles.css"><title>Local category preview</title></head><body><div id="root"></div><script type="module" src="/preview.js"></script></body></html>\n')
console.log('Actual add/list components bundled with fictional read-only database adapter.')
