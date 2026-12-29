export const VERSION=1;
export const STORAGE_KEY='telar.crm.local.v1';
export const DEFAULT_CATEGORIES=['Professional','Academic','Business','Legal','Leadership','Personal'];
export const STAGES=['Identified','Contact established','In progress','Completed'];
export const CONTACT_FIELDS=['firstName','lastName','preferredName','company','role','industry','email','alternateEmail','phone','alternatePhone','website','social','address','address2','city','state','postalCode','country','birthday','importantDate','importantDateLabel','metDate','metAt','preferredChannel','notes','tags','categories','cadence','nextFollowUp','favorite','eventIds'];
export const INTERACTION_TYPES=['Meeting','Call','Email','Message','Coffee / lunch','Event','Other'];
export const uid=()=>globalThis.crypto?.randomUUID?.() || ('id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
export const stamp=()=>new Date().toISOString();
export function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export const today=()=>dateKey();
export function validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false; const d=new Date(v+'T12:00:00');return !Number.isNaN(+d)&&dateKey(d)===v}
export function addDays(v,n){if(!validDate(v))return '';const d=new Date(v+'T12:00:00');d.setDate(d.getDate()+Number(n));return dateKey(d)}
export function weekStart(v=today()){const d=new Date(v+'T12:00:00');d.setDate(d.getDate()-(d.getDay()+6)%7);return dateKey(d)}
export function daysBetween(from,to=today()){return validDate(from)&&validDate(to)?Math.round((Date.parse(to+'T00:00:00Z')-Date.parse(from+'T00:00:00Z'))/864e5):null}
export function fmtDate(v,opts={month:'short',day:'numeric',year:'numeric'}){return validDate(v)?new Date(v+'T12:00:00').toLocaleDateString('en-US',opts):'Not set'}
export function relativeDue(v,t=today()){if(!validDate(v))return 'Not scheduled';let n=daysBetween(t,v);return n===0?'Today':n===1?'Tomorrow':n===-1?'1 day overdue':n<0?Math.abs(n)+' days overdue':n<=7?'In '+n+' days':fmtDate(v,{month:'short',day:'numeric',...(v.slice(0,4)!==t.slice(0,4)?{year:'numeric'}:{})})}
export const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export const clean=(s,max=300)=>String(s??'').trim().slice(0,max);
export const strList=(s,max=50)=>Array.from(new Set((Array.isArray(s)?s:String(s??'').split(',')).map(v=>clean(v,100)).filter(Boolean))).slice(0,max);
export const displayName=c=>[c?.firstName,c?.lastName].filter(Boolean).join(' ')||c?.preferredName||'Unnamed contact';
export const briefName=c=>c?.preferredName||c?.firstName||displayName(c);
export function initials(c){const n=[c?.firstName,c?.lastName].filter(Boolean);return (n.length?n.map(s=>Array.from(s)[0]).slice(0,2).join(''):Array.from(displayName(c)).slice(0,2).join('')).toUpperCase()}
export function tone(c){return Array.from(displayName(c)).reduce((a,b)=>a+b.charCodeAt(0),0)%6}
export function newDB(){return {contacts:[],interactions:[],tasks:[],events:[],opportunities:[],links:[],settings:{name:'',weeklyGoal:5,achievements:true,categories:[...DEFAULT_CATEGORIES],lastBackup:''}}}
function asDate(v){return validDate(v)?v:''}
function asStamp(v){return typeof v==='string'&&!Number.isNaN(Date.parse(v))?new Date(v).toISOString():stamp()}
function idOrNew(v){return clean(v,100)||uid()}
export function contactRecord(raw={},existing=null){
 const c={id:existing?.id||idOrNew(raw.id),createdAt:existing?.createdAt||asStamp(raw.createdAt),updatedAt:existing?stamp():asStamp(raw.updatedAt)};
 for(const key of CONTACT_FIELDS){const v=raw[key];if(['categories','tags','eventIds'].includes(key))c[key]=strList(v,key==='eventIds'?100:30);else if(['birthday','importantDate','metDate','nextFollowUp'].includes(key))c[key]=asDate(v);else if(key==='cadence')c[key]=Math.min(730,Math.max(0,Math.round(Number(v)||0)));else if(key==='favorite')c[key]=v===true||v==='true'||v==='on'||v===1||v==='1';else c[key]=clean(v,key==='notes'?20000:key==='address'||key==='address2'?500:300)}
 if(!c.firstName&&!c.lastName&&!c.preferredName)throw Error('Enter a first name, last name, or preferred name.');
 return c
}
export function interactionRecord(raw={},existing=null){const date=asDate(raw.date);if(!date)throw Error('Choose a valid interaction date.');if(date>today())throw Error('An interaction cannot be recorded in the future.');const title=clean(raw.title,300);if(!title)throw Error('Enter an interaction title.');return {id:existing?.id||idOrNew(raw.id),contactId:clean(raw.contactId,100),eventId:clean(raw.eventId,100),date,type:INTERACTION_TYPES.includes(raw.type)?raw.type:'Other',title,notes:clean(raw.notes,20000),createdAt:existing?.createdAt||asStamp(raw.createdAt),updatedAt:stamp()}}
export function taskRecord(raw={},existing=null){const title=clean(raw.title,300);if(!title)throw Error('Enter a follow-up or commitment.');const due=asDate(raw.due);if(!due)throw Error('Choose a due date.');return {id:existing?.id||idOrNew(raw.id),contactId:clean(raw.contactId,100),title,due,notes:clean(raw.notes,20000),done:raw.done===true,completedAt:raw.done?asStamp(raw.completedAt):'',createdAt:existing?.createdAt||asStamp(raw.createdAt),updatedAt:stamp()}}
export function eventRecord(raw={},existing=null){const name=clean(raw.name,300);if(!name)throw Error('Enter the event name.');const date=asDate(raw.date);if(!date)throw Error('Choose an event date.');return {id:existing?.id||idOrNew(raw.id),name,date,location:clean(raw.location,500),notes:clean(raw.notes,20000),createdAt:existing?.createdAt||asStamp(raw.createdAt),updatedAt:stamp()}}
export function opportunityRecord(raw={},existing=null){const title=clean(raw.title,300);if(!title)throw Error('Enter an opportunity name.');return {id:existing?.id||idOrNew(raw.id),title,contactId:clean(raw.contactId,100),company:clean(raw.company,300),type:clean(raw.type,100)||'Other',stage:STAGES.includes(raw.stage)?raw.stage:STAGES[0],due:asDate(raw.due),nextAction:clean(raw.nextAction,500),notes:clean(raw.notes,20000),createdAt:existing?.createdAt||asStamp(raw.createdAt),updatedAt:stamp()}}
export function linkRecord(raw={},existing=null){const a=clean(raw.a,100),b=clean(raw.b,100);if(!a||!b||a===b)throw Error('Choose two different contacts.');return {id:existing?.id||idOrNew(raw.id),a,b,type:clean(raw.type,100)||'Know each other',notes:clean(raw.notes,20000),createdAt:existing?.createdAt||asStamp(raw.createdAt),updatedAt:stamp()}}
export const getContact=(db,id)=>db.contacts.find(c=>c.id===id);
export const getEvent=(db,id)=>db.events.find(c=>c.id===id);
export function latestInteraction(db,id){return db.interactions.filter(i=>i.contactId===id).reduce((m,i)=>!m||i.date>m.date?i:m,null)}
export function nextFollow(db,c){if(c.nextFollowUp)return c.nextFollowUp;if(!c.cadence)return '';const last=latestInteraction(db,c.id)?.date||c.metDate||dateKey(new Date(c.createdAt));return addDays(last,c.cadence)}
export function followList(db){return db.contacts.map(c=>({c,due:nextFollow(db,c)})).filter(x=>x.due).sort((a,b)=>a.due.localeCompare(b.due)||displayName(a.c).localeCompare(displayName(b.c)))}
export function upcomingDates(db,asOf=today(),days=30){
 const limit=addDays(asOf,days),out=[];
 for(const c of db.contacts){
  if(c.birthday){let year=Number(asOf.slice(0,4));let date=year+c.birthday.slice(4);
   if(!validDate(date)&&c.birthday.slice(5)==='02-29')date=year+'-02-28';
   if(date<asOf){year++;date=year+c.birthday.slice(4);if(!validDate(date))date=year+'-02-28'}
   if(date>=asOf&&date<=limit)out.push({c,date,label:'Birthday'})
  }
  if(c.importantDate&&c.importantDate>=asOf&&c.importantDate<=limit)out.push({c,date:c.importantDate,label:c.importantDateLabel||'Important date'})
 }
 return out.sort((a,b)=>a.date.localeCompare(b.date)||displayName(a.c).localeCompare(displayName(b.c)))
}
export function dueList(db,asOf=today()){return [...followList(db).filter(f=>f.due<=asOf).map(f=>({kind:'relationship',id:f.c.id,title:'Reconnect with '+displayName(f.c),contactId:f.c.id,due:f.due,c:f.c})),...db.tasks.filter(t=>!t.done&&t.due<=asOf).map(t=>({...t,kind:'task',c:getContact(db,t.contactId)}))].sort((a,b)=>a.due.localeCompare(b.due))}
export function weekStats(db,asOf=today()){const start=weekStart(asOf),within=v=>v>=start&&v<=asOf;return {interactions:db.interactions.filter(i=>within(i.date)).length,contacts:db.contacts.filter(c=>within(dateKey(new Date(c.createdAt)))).length,completed:db.tasks.filter(t=>t.done&&t.completedAt&&within(dateKey(new Date(t.completedAt)))).length}}
export function profileComplete(c){return !!((c.firstName||c.preferredName||c.lastName)&&(c.email||c.phone)&&(c.company||c.role)&&(c.metAt||c.metDate||c.notes))}
export function milestones(db){const complete=db.contacts.filter(profileComplete).length;return [
 {id:'first',title:'First connection',detail:'Save your first contact',n:db.contacts.length,goal:1,icon:'user-plus'},
 {id:'five',title:'Growing circle',detail:'Add 5 connections',n:db.contacts.length,goal:5,icon:'users'},
 {id:'prepared',title:'Well connected',detail:'Complete 3 profiles',n:complete,goal:3,icon:'bookmark'},
 {id:'conversation',title:'Stay in touch',detail:'Log 5 interactions',n:db.interactions.length,goal:5,icon:'message'},
 {id:'promise',title:'Follow through',detail:'Complete 3 commitments',n:db.tasks.filter(t=>t.done).length,goal:3,icon:'check-circle'},
 {id:'network',title:'Connect the dots',detail:'Map 3 relationships',n:db.links.length,goal:3,icon:'network'}]}
export function searchContacts(db,filter={}){
 const terms=normalize(filter.q).split(/\s+/).filter(Boolean);
 const out=db.contacts.filter(c=>{
  const inter=db.interactions.filter(i=>i.contactId===c.id),events=db.events.filter(e=>c.eventIds.includes(e.id)||inter.some(i=>i.eventId===e.id));
  const hay=normalize([displayName(c),...CONTACT_FIELDS.map(k=>Array.isArray(c[k])?c[k].join(' '):c[k]),...inter.flatMap(i=>[i.title,i.notes,i.date]),...events.flatMap(e=>[e.name,e.notes,e.location,e.date])].join(' '));
  if(terms.some(t=>!hay.includes(t)))return false;
  if(filter.category&&filter.category!=='all'&&!c.categories.includes(filter.category))return false;
  if(filter.tag&&filter.tag!=='all'&&!c.tags.includes(filter.tag))return false;
  if(filter.favorite&&!c.favorite)return false;
  const which=filter.dateField||'metDate';const val=which==='createdAt'?dateKey(new Date(c.createdAt)):which==='lastInteraction'?latestInteraction(db,c.id)?.date:which==='nextFollowUp'?nextFollow(db,c):which==='updatedAt'?dateKey(new Date(c.updatedAt)):c[which];
  if(filter.from&&(!val||val<filter.from))return false;
  if(filter.to&&(!val||val>filter.to))return false;
  return true
 });
 const name=(a,b)=>displayName(a).localeCompare(displayName(b),undefined,{sensitivity:'base'});
 if(filter.sort==='new')out.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)||name(a,b));
 else if(filter.sort==='due')out.sort((a,b)=>(nextFollow(db,a)||'9999').localeCompare(nextFollow(db,b)||'9999')||name(a,b));
 else if(filter.sort==='recent')out.sort((a,b)=>(latestInteraction(db,b.id)?.date||'').localeCompare(latestInteraction(db,a.id)?.date||'')||name(a,b));
 else if(filter.sort==='company')out.sort((a,b)=>(a.company||'zzzz').localeCompare(b.company||'zzzz')||name(a,b));
 else out.sort(name);
 return out
}
export function upsert(db,key,record){let i=db[key].findIndex(r=>r.id===record.id);if(i===-1)db[key].push(record);else db[key][i]=record;return record}
export function removeContact(db,id){db.contacts=db.contacts.filter(c=>c.id!==id);db.interactions=db.interactions.filter(i=>i.contactId!==id);db.tasks=db.tasks.filter(t=>t.contactId!==id);db.links=db.links.filter(l=>l.a!==id&&l.b!==id);db.opportunities.forEach(o=>{if(o.contactId===id)o.contactId=''});return db}
export function removeEvent(db,id){db.events=db.events.filter(e=>e.id!==id);db.contacts.forEach(c=>c.eventIds=c.eventIds.filter(k=>k!==id));db.interactions.forEach(i=>{if(i.eventId===id)i.eventId=''});return db}
export function exportBackup(db){return {schema:'telar-personal-crm',version:VERSION,exportedAt:stamp(),data:db}}
export function validateBackup(raw){
 if(!raw||raw.schema!=='telar-personal-crm'||raw.version!==VERSION||!raw.data||typeof raw.data!=='object')throw Error('This is not a supported Telar version 1 backup.');
 const d=raw.data,db=newDB(),maps=[['contacts',contactRecord],['interactions',interactionRecord],['tasks',taskRecord],['events',eventRecord],['opportunities',opportunityRecord],['links',linkRecord]];
 for(const [k,builder] of maps){
  if(!Array.isArray(d[k])||d[k].length>25000)throw Error('Invalid or oversized '+k+' list.');
  const seen=new Set();db[k]=d[k].map(r=>{if(!r||typeof r!=='object'||!r.id||seen.has(r.id))throw Error('Missing or duplicate ID in '+k+'.');seen.add(r.id);const v=builder(r);v.updatedAt=asStamp(r.updatedAt);return v});
 }
 const cs=new Set(db.contacts.map(c=>c.id)),es=new Set(db.events.map(e=>e.id));if(db.interactions.some(i=>!cs.has(i.contactId)||(i.eventId&&!es.has(i.eventId)))||db.tasks.some(t=>t.contactId&&!cs.has(t.contactId))||db.opportunities.some(o=>o.contactId&&!cs.has(o.contactId))||db.links.some(l=>!cs.has(l.a)||!cs.has(l.b))||db.contacts.some(c=>c.eventIds.some(e=>!es.has(e))))throw Error('Backup contains a missing contact or event reference.');
 const s=d.settings||{};db.settings={name:clean(s.name,80),weeklyGoal:Math.min(100,Math.max(1,Math.round(Number(s.weeklyGoal)||5))),achievements:s.achievements!==false,categories:strList(s.categories||DEFAULT_CATEGORIES,80),lastBackup:asDate(s.lastBackup)};
 for(const c of db.contacts)for(const k of c.categories)if(!db.settings.categories.includes(k))db.settings.categories.push(k);
 return db
}
export const CSV_COLUMNS=['firstName','lastName','preferredName','company','role','industry','email','alternateEmail','phone','alternatePhone','website','social','address','address2','city','state','postalCode','country','birthday','importantDate','importantDateLabel','metDate','metAt','preferredChannel','notes','tags','categories','cadence','nextFollowUp','favorite'];
const quote=v=>'"'+String(v??'').replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';
export function contactsCSV(contacts){return [CSV_COLUMNS.join(','),...contacts.map(c=>CSV_COLUMNS.map(k=>quote(Array.isArray(c[k])?c[k].join(', '):c[k])).join(','))].join('\r\n')}
export function parseCSV(text){
 let rows=[],row=[],val='',quoted=false;const input=String(text).replace(/^\uFEFF/,'');
 for(let i=0;i<input.length;i++){const ch=input[i];if(quoted){if(ch==='"'&&input[i+1]==='"'){val+='"';i++}else if(ch==='"')quoted=false;else val+=ch}else if(ch==='"'&&val===''){quoted=true}else if(ch===','){row.push(val);val=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&input[i+1]==='\n')i++;row.push(val);if(row.some(v=>v!==''))rows.push(row);row=[];val=''}else val+=ch}
 if(quoted)throw Error('CSV has an unclosed quoted field.');row.push(val);if(row.some(v=>v!==''))rows.push(row);return rows
}
const headerNorm=s=>normalize(s).replace(/[^a-z0-9]/g,'');
const ALIASES={firstname:'firstName',givenname:'firstName',lastname:'lastName',familyname:'lastName',surname:'lastName',preferredname:'preferredName',nickname:'preferredName',fullname:'fullName',name:'fullName',company:'company',organization:'company',organizationname:'company',jobtitle:'role',title:'role',role:'role',position:'role',email:'email',emailaddress:'email',email1value:'email',email2value:'alternateEmail',phone:'phone',phonenumber:'phone',phone1value:'phone',mobilephone:'phone',mobile:'phone',phone2value:'alternatePhone',address1:'address',street:'address',zip:'postalCode',zipcode:'postalCode',postalcode:'postalCode',notes:'notes',labels:'categories',category:'categories',tags:'tags',dateofbirth:'birthday',birthdate:'birthday',datewemet:'metDate'};
for(const k of CSV_COLUMNS)ALIASES[headerNorm(k)]=k;
export function prepareCSV(db,text){
 const rows=parseCSV(text);if(rows.length<2)throw Error('CSV needs a header and at least one contact.');if(rows.length>10001)throw Error('Import a maximum of 10,000 contacts at a time.');
 const keys=rows[0].map(h=>ALIASES[headerNorm(h)]||'');if(!keys.some(k=>['firstName','lastName','preferredName','fullName'].includes(k)))throw Error('CSV needs a name, firstName or lastName column.');
 const usedEmails=new Set(db.contacts.map(c=>normalize(c.email)).filter(Boolean)),usedNames=new Set(db.contacts.map(c=>normalize(displayName(c)+'|'+(c.company||''))));let added=[],duplicates=0,invalid=0;
 for(const row of rows.slice(1)){
  let r={};keys.forEach((k,i)=>{if(k&&row[i]!=null)r[k]=row[i].replace(/^'(?=[=+\-@\t\r])/,'')});
  if(r.fullName&&!r.firstName&&!r.lastName){let [f,...l]=r.fullName.trim().split(/\s+/);r.firstName=f;r.lastName=l.join(' ')}
  try{const c=contactRecord(r);const e=normalize(c.email),name=normalize(displayName(c)+'|'+c.company);
   if((e&&usedEmails.has(e))||(!e&&usedNames.has(name))){duplicates++;continue}
   if(e)usedEmails.add(e);usedNames.add(name);added.push(c)
  }catch{invalid++}
 }
 return {added,duplicates,invalid}
}
export function demoDB(){
 const d=newDB(),t=today();d.settings.name='';d.settings.weeklyGoal=5;
 const recs=[
 ['Maya','Chen','Arc & Field','Business Development Lead','Professional','technology, sales','Email',14,-18,-1,'Met at a careers panel. Interested in B2B growth and customer strategy.'],
 ['Rafael','Torres','Brightline Ventures','Co-founder','Business','startup, strategy','Phone',30,-52,3,'Discussed workflow automation and a possible introduction.'],
 ['Amina','Patel','Harbor Law Group','Associate Attorney','Legal','law, mentorship','Email',60,-62,-2,'Shared advice on exploring business law.'],
 ['Noah','Bennett','University Alumni Network','Program Coordinator','Academic','alumni, campus','Message',30,-12,8,'Organizes alumni networking events.'],
 ['Isabel','Morales','Open City Foundation','Community Director','Leadership','community, events','Email',90,-30,15,'Met at a community leadership workshop.'],
 ['Elliot','Park','Northstar Studio','Product Designer','Professional','design, product','Email',30,-7,23,'Interested in productivity tools and good design.']
 ];
 d.contacts=recs.map((x,j)=>contactRecord({id:'demo-c'+j,firstName:x[0],lastName:x[1],company:x[2],role:x[3],categories:[x[4]],tags:x[5],preferredChannel:x[6],cadence:x[7],metDate:addDays(t,x[8]),nextFollowUp:addDays(t,x[9]),notes:x[10],email:x[0].toLowerCase()+'@example.com',city:'Orlando',metAt:'Networking event',favorite:j<2,createdAt:addDays(t,j<2?-1:-8)+'T12:00:00Z'}));
 d.contacts[0].birthday='1997'+addDays(t,4).slice(4);if(!validDate(d.contacts[0].birthday))d.contacts[0].birthday='1996-02-29';d.contacts[1].importantDate=addDays(t,12);d.contacts[1].importantDateLabel='Company launch anniversary';
 const ev=eventRecord({id:'demo-event',name:'Career Connections Meetup',date:addDays(t,-3),location:'Orlando',notes:'Talked about career paths and introductions.'});d.events.push(ev);d.contacts[0].eventIds=[ev.id];d.contacts[5].eventIds=[ev.id];
 d.interactions=[interactionRecord({id:'demo-i1',contactId:'demo-c0',date:addDays(t,-1),type:'Call',title:'Discussed upcoming opportunities',notes:'Send a short update and ask about the upcoming panel.'}),interactionRecord({id:'demo-i2',contactId:'demo-c5',eventId:ev.id,date:addDays(t,-3),type:'Event',title:'Met at the career meetup',notes:'Shared ideas on product design.'}),interactionRecord({id:'demo-i3',contactId:'demo-c2',date:addDays(t,-5),type:'Email',title:'Thank-you message',notes:'Thanked her for the advice.'})];
 d.tasks=[taskRecord({id:'demo-t1',contactId:'demo-c0',title:'Send résumé and a thank-you note',due:t}),taskRecord({id:'demo-t2',contactId:'demo-c1',title:'Share the automation proposal',due:addDays(t,3)}),taskRecord({id:'demo-t3',contactId:'demo-c5',title:'Share the portfolio link',due:addDays(t,-2),done:true,completedAt:addDays(t,-1)+'T12:00:00Z'})];
 d.opportunities=[opportunityRecord({title:'Sales internship introduction',company:'Arc & Field',contactId:'demo-c0',type:'Career',stage:'Contact established',nextAction:'Send résumé'}),opportunityRecord({title:'Workflow consulting partnership',company:'Brightline Ventures',contactId:'demo-c1',type:'Business',stage:'In progress',nextAction:'Share proposal'}),opportunityRecord({title:'Business law informational interview',company:'Harbor Law Group',contactId:'demo-c2',type:'Mentorship',stage:'Identified',nextAction:'Request a short call'})];
 d.links=[linkRecord({a:'demo-c0',b:'demo-c3',type:'Introduced by'}),linkRecord({a:'demo-c1',b:'demo-c5',type:'Worked together'}),linkRecord({a:'demo-c3',b:'demo-c4',type:'Same organization'})];
 return d
}
