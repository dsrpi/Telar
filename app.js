import * as C from './core.js';
const app=document.querySelector('#app'),modal=document.querySelector('#modal'),toast=document.querySelector('#toast');
const ICONS={
 home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',journal:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M11 8h5M11 12h5M11 16h4"/>',briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18M10 13v2h4v-2"/>',network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10.5 7.5-4 7.5m7-7.5 4 7.5M8 18h8"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m10 2-1 3-3 1-3-1-1 2 2 3v4l-2 3 1 2 3-1 3 1 1 3h4l1-3 3-1 3 1 1-2-2-3v-4l2-3-1-2-3 1-3-1-1-3z"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',plus:'<path d="M12 5v14M5 12h14"/>','user-plus':'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M19 8v6M16 11h6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',check:'<path d="m5 12 4 4L19 6"/>','check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',message:'<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.5-3A8.5 8.5 0 1 1 21 11.5z"/>',award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',filter:'<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="8" cy="17" r="2" fill="currentColor" stroke="none"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',edit:'<path d="m14 5 5 5M4 20l4-.8L21 6l-3-3L5 16z"/>',trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',phone:'<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z"/>',building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 17v4h16v-4"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',more:'<circle cx="5" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.7" fill="currentColor" stroke="none"/>',map:'<path d="M12 22s7-7.2 7-13a7 7 0 0 0-14 0c0 5.8 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',spark:'<path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3Z"/>',arrow:'<path d="m9 18 6-6-6-6"/>',refresh:'<path d="M3 12a9 9 0 0 1 16-5l2 3M21 4v6h-6M21 12a9 9 0 0 1-16 5l-2-3M3 20v-6h6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18Z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',link:'<path d="m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m4 0 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(1 0) scale(.92)"/>'
};
const e=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const ic=(name,size='')=>'<svg aria-hidden="true" class="ic '+e(size)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||ICONS.info)+'</svg>';
const btn=(label,act,{id='',icon='',kind='secondary',sm=false,extra='',title=''}={})=>'<button type="button" class="btn btn-'+kind+(sm?' btn-sm':'')+'" data-action="'+e(act)+'"'+(id?' data-id="'+e(id)+'"':'')+(title?' title="'+e(title)+'"':'')+' '+extra+'>'+(icon?ic(icon,sm?'sm':''):'')+e(label)+'</button>';
const iconBtn=(name,act,id,label,more='')=>'<button type="button" class="icon-btn '+more+'" data-action="'+e(act)+'" data-id="'+e(id||'')+'" aria-label="'+e(label)+'" title="'+e(label)+'">'+ic(name)+'</button>';
const chip=(label,style='')=>'<span class="chip '+style+'">'+e(label)+'</span>';
const avatar=(c,size='')=>'<span class="avatar '+size+'" data-tone="'+C.tone(c)+'" aria-hidden="true">'+e(C.initials(c))+'</span>';
const dueChip=(date)=>date?chip(C.relativeDue(date),date<C.today()?'red':date===C.today()?'amber':'green'):chip('Not scheduled','outline');
const dateText=d=>C.fmtDate(d,{month:'short',day:'numeric',year:'numeric'});
const contactName=id=>{const c=C.getContact(db,id);return c?C.displayName(c):'No contact'};
const contactLink=id=>id&&C.getContact(db,id)?'<button type="button" class="link-text" data-action="profile" data-id="'+e(id)+'">'+e(contactName(id))+'</button>':'';
const safeURL=(s)=>{try{const u=new URL(/^https?:\/\//i.test(s)?s:'https://'+s);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
const pct=(n,g)=>Math.min(100,Math.round(100*n/Math.max(1,g)));
let db=C.newDB(),storageError='',rawRecovery='',demo=false,realDB=null,installEvent=null;
try{const raw=localStorage.getItem(C.STORAGE_KEY);if(raw){try{db=C.validateBackup(JSON.parse(raw))}catch(err){storageError='Saved data could not be opened. Download the recovery file in Settings before restoring or resetting.';rawRecovery=raw}}}catch{storageError='Browser storage is unavailable. Changes may not persist.'}
let view='home',filters={q:'',category:'all',tag:'all',sort:'name',favorite:false,dateField:'metDate',from:'',to:''},showFilters=false,followTab='agenda',journalTab='interactions',journalSearch='',opportunityFilter='all',networkFilter='all',networkFocus='',toastTimer,modalMeta=null,modalDirty=false;
let lastFocused=null,celebration='';
function save(){if(demo)return true;if(rawRecovery){storageError='Saved data could not be opened. Download the recovery file in Settings before restoring or resetting.';return false}try{localStorage.setItem(C.STORAGE_KEY,JSON.stringify(C.exportBackup(db)));storageError='';return true}catch(err){storageError='Storage failed. Changes are in memory only — export a backup now.';return false}}
function notify(msg,error=false,celebrate=false){clearTimeout(toastTimer);toast.textContent=msg;toast.className='toast show'+(error?' error':'')+(celebrate?' achievement-toast':'');toastTimer=setTimeout(()=>{toast.className='toast'},4500)}
function mutate(fn,msg='Saved',opts={}){
 const before=new Set(C.milestones(db).filter(m=>m.n>=m.goal).map(m=>m.id));fn();const persisted=save();const unlocked=C.milestones(db).filter(m=>m.n>=m.goal&&!before.has(m.id));render();
 if(!persisted)notify('Not saved to device. Export a backup now.',true);
 else if(unlocked.length&&db.settings.achievements&&!opts.quiet){celebration='Milestone achieved: '+unlocked[0].title+'!';notify(msg+' · '+celebration,false,true);setTimeout(()=>{celebration=''},5000)}
 else if(msg)notify(msg);
}
function navigate(v){if(modal.open)closeModal(false);view=v;render();window.scrollTo({top:0,behavior:'instant'})}
const NAV=[['home','Overview','home'],['contacts','People','users'],['follow','Follow-ups','clock'],['journal','Journal','journal'],['opportunities','Opportunities','briefcase'],['network','Network','network'],['settings','Settings','settings']];
function navItem(v,label,icon){const n=v==='follow'?C.dueList(db).length:0;return '<button type="button" class="nav-item '+(view===v?'active':'')+'" data-action="nav" data-id="'+v+'" '+(view===v?'aria-current="page"':'')+'>'+ic(icon)+e(label)+(n?'<span class="count">'+n+'</span>':'')+'</button>'}
function render(){
 const due=C.dueList(db).length,who=db.settings.name.trim()||'D';
 app.innerHTML='<div class="shell"><aside class="sidebar"><button class="brand" data-action="nav" data-id="home"><img src="icons/icon-192.png" alt=""><div><strong>telar.</strong><span>Personal CRM</span></div></button><div class="nav-group"><div class="nav-label">Workspace</div>'+NAV.slice(0,6).map(x=>navItem(...x)).join('')+'</div><div class="nav-bottom"><div class="nav-group">'+navItem(...NAV[6])+'</div><div class="side-note"><i></i> '+(demo?'Demo workspace':'Private · this device')+'</div></div></aside><div class="workspace"><header class="topbar"><button class="mobile-brand" data-action="nav" data-id="home"><img src="icons/icon-192.png" alt="">telar.</button><button class="head-search" data-action="global-search" aria-label="Search your network">'+ic('search')+'<span>Search your network</span><kbd>⌘ K</kbd></button><div class="head-actions">'+btn('New contact','new-contact',{kind:'primary',icon:'plus'})+'<span class="avatar-self" aria-label="Your workspace">'+e(who[0].toUpperCase())+'</span></div></header>'+(demo?'<div class="demo-banner">'+ic('info','sm')+' Demo workspace · fictional sample data <button data-action="exit-demo">Return to my workspace</button></div>':'')+'<main id="main">'+(storageError&&!demo?'<div class="notice warning">'+ic('info')+'<span class="flex1">'+e(storageError)+'</span>'+btn('Settings','nav',{id:'settings',sm:true})+'</div>':'')+({home:renderHome,contacts:renderContacts,follow:renderFollow,journal:renderJournal,opportunities:renderOpportunities,network:renderNetwork,settings:renderSettings}[view]||renderHome)()+'</main></div><nav class="mobile-nav" aria-label="Main navigation">'+[['home','Home','home'],['contacts','People','users'],['follow','Follow-ups','clock'],['journal','Journal','journal'],['more','More','more']].map(([v,l,i])=>'<button class="'+(view===v||(v==='more'&&['opportunities','network','settings'].includes(view))?'active':'')+'" data-action="'+(v==='more'?'more':'nav')+'" data-id="'+v+'"><span class="nav-icon">'+ic(i)+(v==='follow'&&due?'<span class="dot"></span>':'')+'</span>'+l+'</button>').join('')+'</nav></div>';
 if(view==='network')requestAnimationFrame(drawNetwork);
}
function pageHead(title,sub,actions='',eyebrow=''){return '<div class="page-head"><div>'+(eyebrow?'<div class="eyebrow">'+e(eyebrow)+'</div>':'')+'<h1>'+e(title)+'</h1><p>'+e(sub)+'</p></div>'+(actions?'<div class="page-head-actions">'+actions+'</div>':'')+'</div>'}
function empty(icon,title,desc,action=''){return '<div class="empty"><div class="empty-icon">'+ic(icon,'lg')+'</div><h3>'+e(title)+'</h3><p>'+e(desc)+'</p>'+action+'</div>'}
function metric(icon,val,label){return '<div class="card metric"><span class="icon-tile">'+ic(icon)+'</span><div><strong>'+e(val)+'</strong><div class="meta">'+e(label)+'</div></div></div>'}
function cardsMilestones(items){return '<div class="milestone-grid">'+items.map(m=>'<div class="milestone '+(m.n>=m.goal?'unlocked':'')+'"><div class="row between"><div class="award-icon">'+ic(m.icon,'sm')+'</div>'+(m.n>=m.goal?'<span class="chip done">'+ic('check','sm')+'</span>':'<span class="small muted">'+Math.min(m.n,m.goal)+'/'+m.goal+'</span>')+'</div><h3>'+e(m.title)+'</h3><p>'+e(m.detail)+'</p><div class="progress-bar" aria-label="'+m.n+' of '+m.goal+'"><span style="width:'+pct(m.n,m.goal)+'%"></span></div></div>').join('')+'</div>'}
function taskRow(t,compact=false){
 const isRel=t.kind==='relationship',done=t.done===true,contact=t.c||C.getContact(db,t.contactId);
 const action=isRel?'complete-relationship':'toggle-task';
 return '<div class="task-row"><button class="task-check '+(done?'checked':'')+'" data-action="'+action+'" data-id="'+e(t.id)+'" aria-label="'+(done?'Reopen':'Complete')+' '+e(t.title)+'">'+(done?ic('check','sm'):'')+'</button><div class="details"><button type="button" class="'+(done?'done-title':'')+'" data-action="'+(isRel?'profile':'edit-task')+'" data-id="'+e(isRel?t.contactId:t.id)+'">'+e(t.title)+'</button><p>'+(isRel?'Relationship follow-up':contact?e(C.displayName(contact)):'Personal commitment')+(t.notes?' · '+e(t.notes.slice(0,120)):'')+'</p></div>'+(done?chip('Done','green'):dueChip(t.due))+(compact?'':iconBtn('more',isRel?'relationship-actions':'task-actions',t.id,'More actions'))+'</div>'
}
function activityRow(i,opts={}){
 const c=C.getContact(db,i.contactId);
 return '<div class="activity-row align-start"><div class="activity-icon">'+ic(i.type==='Email'?'mail':i.type==='Call'?'phone':i.type==='Event'?'calendar':'message','sm')+'</div><div class="flex1"><div class="row wrap"><strong>'+e(i.title)+'</strong>'+chip(i.type)+'</div><div class="meta">'+(opts.hideContact?'':contactLink(i.contactId)+' · ')+e(dateText(i.date))+(i.eventId&&C.getEvent(db,i.eventId)?' · '+e(C.getEvent(db,i.eventId).name):'')+'</div>'+(i.notes?'<p class="note">'+e(opts.compact?i.notes.slice(0,130)+(i.notes.length>130?'…':''):i.notes)+'</p>':'')+'</div>'+(opts.compact?'':iconBtn('edit','edit-interaction',i.id,'Edit interaction'))+'</div>'
}
function upcomingDatesCard(){const items=C.upcomingDates(db);return '<section class="card"><div class="card-head"><div><h2>Important dates</h2><p>Next 30 days</p></div>'+ic('calendar','lg')+'</div>'+(items.length?items.map(d=>'<div class="person-row"><button class="person-content" data-action="profile" data-id="'+e(d.c.id)+'">'+avatar(d.c,'sm')+'<div class="flex1"><strong class="truncate" style="display:block">'+e(C.displayName(d.c))+'</strong><div class="meta">'+e(d.label)+'</div></div></button>'+dueChip(d.date)+'</div>').join(''):'<p class="meta">No upcoming birthdays or important dates. Add them to a contact profile.</p>')+'</section>'}
function renderHome(){
 const stats=C.weekStats(db),goal=db.settings.weeklyGoal,active=db.opportunities.filter(o=>o.stage!=='Completed').length,due=C.dueList(db),activity=[...db.interactions].sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt.localeCompare(a.createdAt)).slice(0,4),miles=C.milestones(db),name=db.settings.name.trim();
 const first=!db.contacts.length&&!demo;
 return pageHead(name?'Welcome, '+name.split(' ')[0]+'.':'Your network, in focus.',new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'}),btn('Log interaction','new-interaction',{icon:'message'}))+
 (first?'<div class="notice">'+ic('spark')+'<span class="flex1">Start with a real connection or explore a separate fictional demo.</span>'+btn('Explore demo','start-demo',{sm:true})+'</div>':'')+
 '<div class="hero"><div><div class="eyebrow">Your weekly intention</div><h2>'+(stats.interactions>=goal?'You reached your weekly goal.':'Small steps. Stronger connections.')+'</h2><p>'+(stats.interactions>=goal?'Take a moment to appreciate the relationships you made time for.':'Build a habit of reaching out. Log meaningful interactions and keep your promises.')+'</p>'+btn(db.contacts.length?'Log an interaction':'Add your first contact',db.contacts.length?'new-interaction':'new-contact',{kind:'light',icon:db.contacts.length?'message':'plus'})+'</div><div class="progress-ring"><div class="ring" style="--pct:'+pct(stats.interactions,goal)+'%"><div class="ring-inner"><strong>'+stats.interactions+'/'+goal+'</strong><span>interactions</span></div></div><span class="meta">This week</span></div></div>'+
 '<div class="grid-three" style="margin:17px 0">'+metric('users',db.contacts.length,'Total contacts')+metric('clock',due.length,'Follow-ups due')+metric('briefcase',active,'Open opportunities')+'</div>'+
 '<div class="grid-main"><div class="stack" style="gap:18px"><section class="card"><div class="card-head"><div><h2>Follow-ups</h2><p>Make time for the people who matter.</p></div>'+btn('View all','nav',{id:'follow',kind:'ghost',sm:true})+'</div>'+(due.length?due.slice(0,5).map(t=>taskRow(t,true)).join(''):empty('check-circle','You’re all caught up','Add a follow-up or give a contact a preferred contact frequency.',btn('New commitment','new-task',{icon:'plus',sm:true})))+'</section><section class="card"><div class="card-head"><div><h2>Recent interactions</h2><p>Remember the details for next time.</p></div>'+btn('Journal','nav',{id:'journal',kind:'ghost',sm:true})+'</div>'+(activity.length?activity.map(i=>activityRow(i,{compact:true})).join(''):empty('journal','Your journal is ready','Log a conversation, meeting or introduction.',btn('Log interaction','new-interaction',{icon:'plus',sm:true})))+'</section></div>'+
 '<div class="stack" style="gap:18px"><section class="card"><div class="card-head"><div><h2>Milestones</h2><p>'+miles.filter(m=>m.n>=m.goal).length+' of '+miles.length+' achieved</p></div>'+ic('award','lg')+'</div>'+cardsMilestones(miles)+'</section><section class="card"><div class="card-head"><div><h2>This week’s progress</h2><p>Monday to Sunday</p></div>'+ic('target','lg')+'</div><div class="person-row"><div class="activity-icon">'+ic('user-plus','sm')+'</div><div class="flex1">New connections</div><strong>'+stats.contacts+'</strong></div><div class="person-row"><div class="activity-icon">'+ic('message','sm')+'</div><div class="flex1">Interactions logged</div><strong>'+stats.interactions+'</strong></div><div class="person-row"><div class="activity-icon">'+ic('check-circle','sm')+'</div><div class="flex1">Commitments completed</div><strong>'+stats.completed+'</strong></div>'+btn('Edit weekly goal','preferences',{kind:'ghost',sm:true,icon:'settings'})+'</section>'+upcomingDatesCard()+'</div></div>';
}
function option(v,label,selected){return '<option value="'+e(v)+'" '+(v===selected?'selected':'')+'>'+e(label)+'</option>'}
function selectControl(name,values,selected,opts={}){return '<select class="field-select" '+(opts.id?'id="'+e(opts.id)+'" ':'')+' name="'+e(name)+'" '+(opts.filter?'data-filter="'+e(name)+'" ':'')+(opts.label?'aria-label="'+e(opts.label)+'" ':'')+(opts.required?'required ':'')+'>'+values.map(x=>Array.isArray(x)?option(x[0],x[1],selected):option(x,x,selected)).join('')+'</select>'}
function contactResults(){
 const people=C.searchContacts(db,filters);
 if(!people.length)return '<div class="card">'+empty('users',db.contacts.length?'No matching contacts':'Your contact library starts here',db.contacts.length?'Try a different keyword or remove one of the filters.':'Save a person you met, where you met them and how to stay in touch.',db.contacts.length?btn('Clear filters','reset-filters',{sm:true}):btn('Add contact','new-contact',{kind:'primary',icon:'plus'}))+'</div>';
 return '<div class="count-line"><span>'+people.length+' '+(people.length===1?'contact':'contacts')+(people.length<db.contacts.length?' of '+db.contacts.length:'')+'</span><span>Personal library</span></div><div class="contacts-table"><div class="table-header"><div>Name</div><div>Company & role</div><div class="hide-med">Circles</div><div>Follow-up</div><div></div></div>'+people.map(c=>{
 const due=C.nextFollow(db,c),sub=c.company||c.role||c.email||c.phone||c.preferredName||'Contact';
 return '<div class="contact-line"><button class="person-content" data-action="profile" data-id="'+e(c.id)+'">'+avatar(c)+'<div class="flex1"><strong class="truncate name-text" style="display:block">'+e(C.displayName(c))+'</strong><div class="meta truncate">'+e(c.preferredName&&c.preferredName!==C.displayName(c)?c.preferredName+' · '+sub:sub)+'</div><span class="mobile-due">'+(due?dueChip(due):'')+'</span></div></button><div class="company truncate"><strong class="truncate" style="display:block">'+e(c.company||'—')+'</strong><div class="small muted truncate">'+e(c.role)+'</div></div><div class="hide-med"><div class="categories">'+c.categories.slice(0,2).map(x=>chip(x)).join('')+(c.categories.length>2?chip('+'+(c.categories.length-2),'outline'):'')+'</div></div><div class="due-col">'+dueChip(due)+'</div>'+iconBtn('star','favorite',c.id,c.favorite?'Remove from favorites':'Add to favorites',c.favorite?'starred':'')+'</div>'
 }).join('')+'</div>';
}
function renderContacts(){
 const tags=[...new Set(db.contacts.flatMap(c=>c.tags))].sort((a,b)=>a.localeCompare(b));
 return pageHead('People','Your complete, searchable relationship library.',btn('Import CSV','import-csv',{icon:'upload'})+btn('Add contact','new-contact',{kind:'primary',icon:'plus'}))+
 '<div class="toolbar"><div class="search-field">'+ic('search')+'<input type="search" id="people-search" autocomplete="off" placeholder="Search names, companies, notes, events…" value="'+e(filters.q)+'" aria-label="Search contacts"></div>'+selectControl('category',[['all','All circles'],...db.settings.categories],filters.category,{filter:true,label:'Filter by circle'})+selectControl('sort',[['name','Name A–Z'],['new','Recently added'],['recent','Last interaction'],['due','Next follow-up'],['company','Company']],filters.sort,{filter:true,label:'Sort contacts'})+btn('Filters','toggle-filters',{icon:'filter',kind:showFilters?'primary':'secondary'})+'</div>'+
 (showFilters?'<div class="filter-panel"><div class="field"><label>Keyword tag</label>'+selectControl('tag',[['all','All tags'],...tags],filters.tag,{filter:true,label:'Filter by tag'})+'</div><div class="field"><label>Date refers to</label>'+selectControl('dateField',[['metDate','Date met'],['createdAt','Date added'],['lastInteraction','Last interaction'],['nextFollowUp','Next follow-up'],['updatedAt','Last updated'],['birthday','Birthday (full date)'],['importantDate','Important date']],filters.dateField,{filter:true,label:'Date field'})+'</div><div class="field"><label for="filter-from">From</label><input id="filter-from" type="date" data-filter="from" value="'+e(filters.from)+'"></div><div class="field"><label for="filter-to">To</label><input id="filter-to" type="date" data-filter="to" value="'+e(filters.to)+'"></div><label class="check-inline span2"><input type="checkbox" data-filter="favorite" '+(filters.favorite?'checked':'')+'> Favorites only</label>'+btn('Reset filters','reset-filters',{kind:'ghost',sm:true})+'</div>':'')+
 '<div id="contact-results">'+contactResults()+'</div>';
}
function renderFollow(){
 let rel=C.followList(db).map(f=>({kind:'relationship',id:f.c.id,title:'Reconnect with '+C.displayName(f.c),contactId:f.c.id,due:f.due,c:f.c})),tasks=db.tasks.map(t=>({...t,kind:'task'})),all=[...rel,...tasks.filter(t=>!t.done)].sort((a,b)=>a.due.localeCompare(b.due));
 if(followTab==='relationships')all=rel;
 else if(followTab==='commitments')all=tasks.filter(t=>!t.done).sort((a,b)=>a.due.localeCompare(b.due));
 const complete=tasks.filter(t=>t.done).sort((a,b)=>b.completedAt.localeCompare(a.completedAt));
 const list=(rows,title)=>rows.length?'<div class="section-title">'+e(title)+' · '+rows.length+'</div><section class="card">'+rows.map(t=>taskRow(t)).join('')+'</section>':'';
 const overdue=all.filter(t=>t.due<C.today()),tdy=all.filter(t=>t.due===C.today()),upcoming=all.filter(t=>t.due>C.today());
 const tabs=[['agenda','All'],['relationships','Relationships'],['commitments','Commitments'],['completed','Completed']];
 return pageHead('Follow-ups','Turn good intentions into consistent action.',btn('New commitment','new-task',{kind:'primary',icon:'plus'}))+'<div class="tabs">'+tabs.map(([k,l])=>'<button class="tab '+(followTab===k?'active':'')+'" data-action="follow-tab" data-id="'+k+'">'+l+'</button>').join('')+'</div>'+
 (followTab==='completed'?(complete.length?'<section class="card">'+complete.map(t=>taskRow(t)).join('')+'</section>':'<section class="card">'+empty('check-circle','No completed commitments yet','When you fulfill a commitment, mark it complete here.')+'</section>'):all.length?list(overdue,'Overdue')+list(tdy,'Today')+list(upcoming,'Upcoming'):'<section class="card">'+empty('clock','No scheduled follow-ups','Schedule a contact follow-up from their profile, or create a commitment.',btn('New commitment','new-task',{icon:'plus',kind:'primary'}))+'</section>')+
 '<p class="helptext" style="margin-top:16px">Follow-ups are calculated on this device. They appear here and on your dashboard; this version does not send background notifications.</p>';
}
function renderJournal(){
 const tab='<div class="tabs">'+[['interactions','Interactions'],['events','Events']].map(([k,l])=>'<button class="tab '+(journalTab===k?'active':'')+'" data-action="journal-tab" data-id="'+k+'">'+l+'</button>').join('')+'</div>';
 const list=journalTab==='interactions'?journalInteractions():eventCards();
 return pageHead('Journal','Record what happened, where you met and what matters next.',btn(journalTab==='interactions'?'New interaction':'New event',journalTab==='interactions'?'new-interaction':'new-event',{kind:'primary',icon:'plus'}))+tab+'<div class="toolbar"><div class="search-field">'+ic('search')+'<input type="search" id="journal-search" placeholder="'+(journalTab==='interactions'?'Search conversations or people…':'Search event names or places…')+'" value="'+e(journalSearch)+'" aria-label="Search journal"></div></div><div id="journal-results">'+list+'</div>';
}
function journalInteractions(){
 const q=C.normalize(journalSearch),rows=db.interactions.filter(i=>C.normalize([i.title,i.type,i.notes,i.date,contactName(i.contactId),C.getEvent(db,i.eventId)?.name].join(' ')).includes(q)).sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt.localeCompare(a.createdAt));
 if(!rows.length)return '<section class="card">'+empty('journal',q?'No matching interactions':'No interactions yet','Log meetings, calls, messages and introductions.',btn('Log interaction','new-interaction',{kind:'primary',icon:'plus'}))+'</section>';
 let groups=new Map();for(const i of rows){if(!groups.has(i.date))groups.set(i.date,[]);groups.get(i.date).push(i)}
 return [...groups].map(([date,is])=>'<div class="timeline-date">'+e(dateText(date))+'</div><section class="card">'+is.map(i=>activityRow(i)).join('')+'</section>').join('')
}
function eventCards(){
 const q=C.normalize(journalSearch),rows=db.events.filter(ev=>C.normalize([ev.name,ev.location,ev.date,ev.notes,...db.contacts.filter(c=>c.eventIds.includes(ev.id)).map(C.displayName)].join(' ')).includes(q)).sort((a,b)=>b.date.localeCompare(a.date));
 if(!rows.length)return '<section class="card">'+empty('calendar',q?'No matching events':'Your events library','Create a career fair, conference or meetup to organize the people you meet.',btn('Create event','new-event',{kind:'primary',icon:'plus'}))+'</section>';
 return '<div class="event-grid">'+rows.map(ev=>{const people=db.contacts.filter(c=>c.eventIds.includes(ev.id)||db.interactions.some(i=>i.contactId===c.id&&i.eventId===ev.id)),dt=new Date(ev.date+'T12:00:00');return '<section class="card event-card"><div class="row align-start"><div class="event-date"><span>'+dt.toLocaleString('en-US',{month:'short'}).toUpperCase()+'</span><strong>'+dt.getDate()+'</strong></div><div class="flex1"><h3>'+e(ev.name)+'</h3><div class="meta">'+e(ev.location||'Location not set')+'</div><div class="small muted">'+people.length+' '+(people.length===1?'contact':'contacts')+'</div></div>'+iconBtn('edit','edit-event',ev.id,'Edit event')+'</div>'+(ev.notes?'<p class="meta">'+e(ev.notes.slice(0,140))+'</p>':'')+'<div class="row wrap">'+btn('View event','event-detail',{id:ev.id,sm:true})+btn('Add contact','new-contact-event',{id:ev.id,icon:'plus',sm:true,kind:'ghost'})+'</div></section>'}).join('')+'</div>';
}
function renderOpportunities(){
 const rows=db.opportunities.filter(o=>opportunityFilter==='all'||o.type===opportunityFilter),types=[...new Set(db.opportunities.map(o=>o.type))];
 return pageHead('Opportunities','Keep track of the next step in your career, business and personal projects.',btn('New opportunity','new-opportunity',{kind:'primary',icon:'plus'}))+'<div class="toolbar">'+selectControl('opp-filter',[['all','All types'],...types],opportunityFilter,{label:'Filter opportunities'})+'<span class="meta">'+rows.length+' opportunities</span></div><div class="pipeline">'+C.STAGES.map(stage=>{
 const items=rows.filter(o=>o.stage===stage).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
 return '<div class="pipe-column"><div class="pipe-head"><h2>'+e(stage)+'</h2>'+chip(items.length)+'</div>'+items.map(o=>'<article class="pipe-item"><div class="row align-start"><h3 class="flex1">'+e(o.title)+'</h3>'+iconBtn('edit','edit-opportunity',o.id,'Edit opportunity')+'</div><p>'+e(o.company||'')+(o.contactId?(o.company?' · ':'')+contactLink(o.contactId):'')+'</p><div class="row wrap">'+chip(o.type)+(o.due?dueChip(o.due):'')+'</div>'+(o.nextAction?'<p><strong>Next:</strong> '+e(o.nextAction)+'</p>':'')+'<label class="small muted">Stage<select class="field-select" data-stage-id="'+e(o.id)+'" aria-label="Move opportunity">'+C.STAGES.map(k=>option(k,k,o.stage)).join('')+'</select></label></article>').join('')+btn('Add opportunity','new-opportunity-stage',{id:stage,kind:'ghost',icon:'plus',sm:true})+'</div>'
 }).join('')+'</div>';
}
function renderNetwork(){
 const people=db.contacts.filter(c=>networkFilter==='all'||c.categories.includes(networkFilter)).sort((a,b)=>C.displayName(a).localeCompare(C.displayName(b)));
 const links=db.links.filter(l=>people.some(c=>c.id===l.a)&&people.some(c=>c.id===l.b));
 return pageHead('Network','See the connections you have actually recorded.',btn('Add connection','new-link',{kind:'primary',icon:'link'}))+'<div class="toolbar">'+selectControl('network-filter',[['all','All circles'],...db.settings.categories],networkFilter,{label:'Filter network'})+selectControl('network-focus',[['','Overview'],...people.map(c=>[c.id,C.displayName(c)])],people.some(c=>c.id===networkFocus)?networkFocus:'',{label:'Focus contact'})+'</div>'+
 (!people.length?'<div class="card">'+empty('network','Your network will grow here','Add people and connect them based on relationships you know.',btn('Add contact','new-contact',{kind:'primary',icon:'plus'}))+'</div>':'<div class="grid-main"><section class="card"><div class="card-head"><div><h2>Relationship map</h2><p>'+people.length+' contacts · '+links.length+' recorded links</p></div></div><div class="network-wrap"><canvas id="network-canvas" aria-label="Relationship map. Use the contact list to select any person." role="img"></canvas><div class="network-key"><span>Solid lines: recorded connections. Dotted lines: your contacts.</span><span>Tap a person to view.</span></div></div><p class="helptext" style="margin-top:12px">For larger networks, choose a person to focus on their direct connections.</p></section><section class="card"><div class="card-head"><h2>People</h2>'+btn('Add link','new-link',{icon:'plus',sm:true})+'</div><div class="network-list">'+people.map(c=>'<div class="person-row"><button class="person-content" data-action="profile" data-id="'+e(c.id)+'">'+avatar(c,'sm')+'<div class="flex1"><strong class="truncate" style="display:block">'+e(C.displayName(c))+'</strong><div class="meta">'+db.links.filter(l=>l.a===c.id||l.b===c.id).length+' '+(db.links.filter(l=>l.a===c.id||l.b===c.id).length===1?'connection':'connections')+'</div></div></button>'+iconBtn('target','focus-network',c.id,'Focus on '+C.displayName(c))+'</div>').join('')+'</div></section></div>')+
 (links.length?'<section class="card" style="margin-top:19px"><div class="card-head"><h2>Recorded connections</h2></div>'+links.map(l=>'<div class="profile-rel row"><div class="flex1">'+contactLink(l.a)+' <span class="muted">— '+e(l.type)+' —</span> '+contactLink(l.b)+(l.notes?'<div class="meta">'+e(l.notes)+'</div>':'')+'</div>'+iconBtn('edit','edit-link',l.id,'Edit connection')+'</div>').join('')+'</section>':'');
}
let canvasNodes=[];
function drawNetwork(){
 const can=document.getElementById('network-canvas');if(!can)return;
 const rect=can.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const dpr=Math.min(2,window.devicePixelRatio||1),w=rect.width,h=rect.height;
 can.width=Math.floor(w*dpr);can.height=Math.floor(h*dpr);const ctx=can.getContext('2d');ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);ctx.font='12px -apple-system, system-ui, sans-serif';ctx.fillStyle='#7b9586';ctx.textAlign='center';
 const list=db.contacts.filter(c=>networkFilter==='all'||c.categories.includes(networkFilter));let focus=list.find(c=>c.id===networkFocus);
 let filtered=focus?list.filter(c=>c.id===focus.id||db.links.some(l=>(l.a===focus.id&&l.b===c.id)||(l.b===focus.id&&l.a===c.id))):list.slice(0,30);
 if(!filtered.length)return;
 const others=filtered.filter(c=>!focus||c.id!==focus.id),cx=w/2,cy=h/2;
 const radiusX=Math.max(40,w/2-48),radiusY=Math.max(40,h/2-43),nodeR=others.length>16?15:22;canvasNodes=[];
 if(focus)canvasNodes.push({c:focus,x:cx,y:cy,r:25});
 else{ctx.beginPath();ctx.arc(cx,cy,25,0,Math.PI*2);ctx.fillStyle='#153b32';ctx.fill();ctx.fillStyle='white';ctx.font='bold 12px system-ui';ctx.fillText('You',cx,cy+4)}
 others.forEach((c,i)=>{let a=2*Math.PI*i/Math.max(1,others.length)-Math.PI/2;if(!focus&&others.length===1)a=-Math.PI/2;const ring=others.length>12&&i%2===1?.73:1;canvasNodes.push({c,x:cx+Math.cos(a)*radiusX*ring,y:cy+Math.sin(a)*radiusY*ring,r:nodeR})});
 const points=new Map(canvasNodes.map(n=>[n.c.id,n]));ctx.lineWidth=1.4;
 if(!focus){ctx.strokeStyle='#cedbd1';ctx.setLineDash([3,5]);for(const n of canvasNodes){ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(n.x,n.y);ctx.stroke()}ctx.setLineDash([])}
 ctx.strokeStyle='#65947b';ctx.lineWidth=2;for(const l of db.links){const a=points.get(l.a),b=points.get(l.b);if(a&&b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
 if(!focus){ctx.beginPath();ctx.arc(cx,cy,25,0,Math.PI*2);ctx.fillStyle='#153b32';ctx.fill();ctx.fillStyle='white';ctx.font='bold 12px system-ui';ctx.fillText('You',cx,cy+4)}
 const colors=['#bfe1c0','#ccdaef','#e8d6ac','#dec8e7','#c3e2d8','#ebc9c2'];
 for(const n of canvasNodes){ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,Math.PI*2);ctx.fillStyle=colors[C.tone(n.c)];ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#23473b';ctx.font='bold '+(n.r<20?11:13)+'px system-ui';ctx.fillText(C.initials(n.c),n.x,n.y+4);if(others.length<=15){const name=C.briefName(n.c).slice(0,16);ctx.fillStyle='#4a695b';ctx.font='11px system-ui';ctx.fillText(name,n.x,n.y+n.r+14,95)}}
 if(list.length>30&&!focus){ctx.fillStyle='#5b7267';ctx.font='12px system-ui';ctx.fillText('Showing 30 of '+list.length+' contacts · select a focus',cx,h-7)}
 can.onclick=ev=>{const r=can.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;const found=canvasNodes.find(n=>Math.hypot(n.x-x,n.y-y)<=n.r+5);if(found)openProfile(found.c.id)};
}
function renderSettings(){
 return pageHead('Settings','Make Telar yours and keep your contact data safe.')+
 '<div class="grid-two"><section class="card settings-section"><h2>Preferences</h2><div class="settings-line"><div><strong>Workspace name</strong><p>'+e(db.settings.name||'Not set')+'</p></div>'+btn('Edit','preferences',{icon:'edit',sm:true})+'</div><div class="settings-line"><div><strong>Weekly interaction goal</strong><p>'+db.settings.weeklyGoal+' meaningful interactions</p></div>'+btn('Change','preferences',{sm:true})+'</div><div class="settings-line"><div><strong>Achievement celebrations</strong><p>Small acknowledgments of your progress.</p></div><label class="check-inline"><input type="checkbox" id="achievement-toggle" '+(db.settings.achievements?'checked':'')+'> On</label></div></section>'+
 '<section class="card settings-section"><div><h2>Circles & categories</h2><p class="meta">Organize your network into custom groups.</p></div><div class="categories">'+db.settings.categories.map(c=>'<span class="set-chip">'+e(c)+'<button data-action="remove-category" data-id="'+e(c)+'" title="Remove '+e(c)+'" aria-label="Remove '+e(c)+'">'+ic('x','sm')+'</button></span>').join('')+'</div><form id="category-form" class="row wrap"><div class="search-field" style="min-width:130px"><input name="category" placeholder="New circle" maxlength="100" required aria-label="New circle name"></div><button class="btn btn-primary" type="submit">'+ic('plus')+' Add</button></form></section></div>'+
 '<section class="card settings-section" style="margin-top:18px"><div class="card-head"><div><h2>Data & backup</h2><p>Local data stays in this browser or installed web app. Export it regularly.</p></div>'+ic('lock','lg')+'</div><div class="settings-line"><div><strong>Full JSON backup</strong><p>All contacts, interactions, events, links, commitments and preferences. '+(db.settings.lastBackup?'Last export: '+e(dateText(db.settings.lastBackup)):'No backup recorded yet.')+'</p></div>'+btn('Export backup','export-backup',{icon:'download'})+'</div><div class="settings-line"><div><strong>Restore backup</strong><p>Replaces the current workspace after confirmation. Use this to transfer data manually to another device.</p></div>'+btn('Restore JSON','import-backup',{icon:'upload'})+'</div><div class="settings-line"><div><strong>Contact spreadsheet</strong><p>Export contacts as CSV (not the journal, links, events or commitments).</p></div><div class="row wrap">'+btn('Export CSV','export-csv',{icon:'download',sm:true})+btn('Import CSV','import-csv',{icon:'upload',sm:true})+'</div></div>'+(rawRecovery?'<div class="settings-line"><div><strong>Recovery file</strong><p>Copy the original saved data before resetting.</p></div>'+btn('Download recovery','recover',{icon:'download'})+'</div>':'')+'<div class="settings-line"><div><strong>Reset workspace</strong><p>Deletes all local records and preferences. Make a backup first.</p></div>'+btn('Reset data','reset-data',{kind:'danger',icon:'trash'})+'</div></section>'+
 '<div class="grid-two"><section class="card"><div class="card-head"><h2>Install Telar</h2>'+ic('download','lg')+'</div><p class="helptext">On iPhone: open your hosted app in Safari, tap Share, then Add to Home Screen. On other supported browsers, use the install option. HTTPS hosting and the first successful online load are required for offline use.</p><div style="margin-top:14px">'+btn(installEvent?'Install app':'Installation guide','install',{icon:'download'})+'</div></section><section class="card"><div class="card-head"><h2>Demo workspace</h2>'+ic('spark','lg')+'</div><p class="helptext">Explore fictional contacts, tasks and opportunities in a separate temporary workspace. Your real data is not changed.</p><div style="margin-top:14px">'+btn(demo?'Exit demo':'Explore demo',demo?'exit-demo':'start-demo',{icon:'users'})+'</div></section></div>'+
 '<p class="helptext" style="margin-top:17px">Telar v1.0 · Local-first. No accounts, server storage, analytics, background alerts, or external integrations. Local records are not encrypted; protect your device and exported files.</p>';
}
function field(name,label,value='',opts={}){
 const id='f-'+name,type=opts.type||'text',attrs=(opts.required?' required':'')+(opts.maxlen?' maxlength="'+opts.maxlen+'"':'')+(opts.placeholder?' placeholder="'+e(opts.placeholder)+'"':'')+(opts.min!=null?' min="'+e(opts.min)+'"':'')+(opts.max!=null?' max="'+e(opts.max)+'"':'')+(opts.autocomplete?' autocomplete="'+e(opts.autocomplete)+'"':'');
 let control=opts.type==='textarea'?'<textarea id="'+e(id)+'" name="'+e(name)+'" '+attrs+'>'+e(value)+'</textarea>':opts.options?selectControl(name,opts.options,value,{id,required:opts.required}):'<input id="'+e(id)+'" name="'+e(name)+'" type="'+e(type)+'" value="'+e(value)+'" '+attrs+'>';
 return '<div class="field '+(opts.full?'span2':'')+'"><label for="'+e(id)+'">'+e(label)+(opts.required?' *':'')+'</label>'+control+(opts.help?'<small>'+e(opts.help)+'</small>':'')+'</div>'
}
function multiChecks(name,values,selected=[]){return '<div class="categories">'+values.map(v=>{const [k,l]=Array.isArray(v)?v:[v,v];return '<label class="category-toggle"><input type="checkbox" name="'+e(name)+'" value="'+e(k)+'" '+(selected.includes(k)?'checked':'')+'>'+e(l)+'</label>'}).join('')+'</div>'}
function data(form){return Object.fromEntries(new FormData(form).entries())}
function chooseContacts(selected='',allowNone=true){return [[ '',allowNone?'No linked contact':'Choose a contact'],...C.searchContacts(db,{}).map(c=>[c.id,C.displayName(c)+(c.company?' · '+c.company:'')])]}
function chooseEvents(){return [['','No event'],...db.events.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(ev=>[ev.id,ev.name+' · '+dateText(ev.date)])]}
function openDialog(title,subtitle,body,footer='',meta=null,wide=false){
 if(modal.open&&modalDirty&&!confirm('Discard unsaved changes?'))return false;
 if(!modal.open)lastFocused=document.activeElement;
 modalMeta=meta;modalDirty=false;delete modal.dataset.profileId;delete modal.dataset.eventId;modal.classList.toggle('wide',wide);
 const tag=meta?'form':'div';
 modal.innerHTML='<'+tag+' class="modal-shell" '+(meta?'id="modal-form"':'')+'><div class="modal-head"><div><h2 id="dialog-title">'+e(title)+'</h2>'+(subtitle?'<p>'+e(subtitle)+'</p>':'')+'</div>'+iconBtn('x','close-modal','','Close')+'</div><div class="modal-body">'+body+'<div id="form-error" class="error-text hidden" role="alert"></div></div>'+(footer?'<div class="modal-foot">'+footer+'</div>':'')+'</'+tag+'>';
 modal.setAttribute('aria-labelledby','dialog-title');if(!modal.open)modal.showModal();modal.querySelector('.modal-body')?.scrollTo(0,0);if(celebration){const b=document.createElement('div');b.className='notice celebration';b.setAttribute('role','status');b.innerHTML=ic('award')+'<span>'+e(celebration)+'</span>';modal.querySelector('.modal-body')?.prepend(b)}return true
}
function closeModal(prompt=true){if(!modal.open)return true;if(prompt&&modalDirty&&!confirm('Discard unsaved changes?'))return false;modalDirty=false;modalMeta=null;modal.close();modal.innerHTML='';if(lastFocused&&document.contains(lastFocused))lastFocused.focus({preventScroll:true});lastFocused=null;return true}
function formFooter(text='Save',deleteAction='',id=''){return (deleteAction?btn('Delete',deleteAction,{id,icon:'trash',kind:'danger',sm:true})+'<span class="spacer"></span>':'')+btn('Cancel','close-modal',{kind:'secondary'})+'<button type="submit" class="btn btn-primary">'+ic('check')+e(text)+'</button>'}
function formError(msg){const err=modal.querySelector('#form-error');if(err){err.textContent=msg;err.classList.remove('hidden');err.scrollIntoView({block:'nearest',behavior:'smooth'})}else notify(msg,true)}
function openContactForm(id='',eventId=''){
 const c=id?C.getContact(db,id):null;const v=c||{cadence:30,categories:[],eventIds:eventId?[eventId]:[],tags:[]};
 if(id&&!c)return;
 const selectedEv=v.eventIds||[],events=db.events.map(ev=>[ev.id,ev.name+' · '+dateText(ev.date)]);
 const body='<div class="form-grid">'+field('firstName','First name',v.firstName,{placeholder:'e.g., Sofia',maxlen:100,autocomplete:'given-name'})+field('lastName','Last name',v.lastName,{maxlen:100,autocomplete:'family-name'})+field('preferredName','Preferred name / nickname',v.preferredName,{maxlen:100,placeholder:'What you remember them as'})+field('company','Company / organization',v.company,{maxlen:300,autocomplete:'organization'})+field('role','Position / title',v.role,{maxlen:300,autocomplete:'organization-title'})+field('industry','Industry',v.industry,{maxlen:300})+field('email','Email',v.email,{type:'email',autocomplete:'email',maxlen:300})+field('phone','Phone',v.phone,{type:'tel',autocomplete:'tel',maxlen:60})+'</div><div class="form-grid"><div class="field span2"><label>Circles</label>'+(db.settings.categories.length?multiChecks('categories',db.settings.categories,v.categories):'<p class="meta">Add circles in Settings.</p>')+'</div>'+field('tags','Keywords / tags',v.tags?.join(', '),{full:true,placeholder:'sales, UCF, mentorship',help:'Separate tags with commas.'})+field('metDate','Date you met',v.metDate,{type:'date',max:C.today()})+field('metAt','Where / how you met',v.metAt,{placeholder:'Career fair, mutual friend…'})+field('notes','Anything to remember',v.notes,{type:'textarea',full:true,placeholder:'What did you discuss? Interests, context, next steps…',maxlen:20000})+'</div>'+
 '<details class="form-section" '+(c?'':'')+'><summary>Contact details & address</summary><div class="form-grid">'+field('alternateEmail','Alternate email',v.alternateEmail,{type:'email'})+field('alternatePhone','Alternate phone',v.alternatePhone,{type:'tel'})+field('website','Website',v.website,{placeholder:'https://…'})+field('social','Social profile URL (manual)',v.social,{placeholder:'https://…'})+field('address','Street address',v.address,{full:true,autocomplete:'street-address'})+field('address2','Address line 2',v.address2,{full:true})+field('city','City',v.city,{autocomplete:'address-level2'})+field('state','State / region',v.state,{autocomplete:'address-level1'})+field('postalCode','Postal code',v.postalCode,{autocomplete:'postal-code'})+field('country','Country',v.country,{autocomplete:'country-name'})+field('birthday','Birthday',v.birthday,{type:'date',max:C.today(),help:'Optional; shown annually.'})+field('importantDate','Important date',v.importantDate,{type:'date',help:'Optional one-time date.'})+field('importantDateLabel','Important date description',v.importantDateLabel,{placeholder:'Milestone, anniversary…',full:true})+field('preferredChannel','Preferred communication',v.preferredChannel,{options:[['','Not set'],'Email','Phone','Message','In person','Other']})+'</div></details>'+
 '<details class="form-section" open><summary>Follow-up & events</summary><div class="form-grid">'+field('cadence','Contact frequency',String(v.cadence??30),{options:[['0','No recurring follow-up'],['7','Weekly'],['14','Every two weeks'],['30','Monthly'],['60','Every two months'],['90','Quarterly'],['180','Every six months'],['365','Yearly'],...(![0,7,14,30,60,90,180,365].includes(v.cadence)?[[String(v.cadence),'Every '+v.cadence+' days']]:[])]})+field('nextFollowUp','Specific next follow-up',v.nextFollowUp,{type:'date',help:'Leave blank for automatic scheduling.'})+
 '<div class="field span2"><label>Networking events</label>'+(events.length?multiChecks('eventIds',events,selectedEv):'<p class="meta">Create an event in your Journal first.</p>')+'</div><label class="check-inline span2"><input type="checkbox" name="favorite" '+(v.favorite?'checked':'')+'> Add to favorites</label></div></details>';
 openDialog(c?'Edit contact':'New contact',c?C.displayName(c):'Capture the essentials now. Add details whenever you have time.',body,formFooter(c?'Save changes':'Save contact',c?'delete-contact':'',c?.id),{kind:'contact',id,eventId},true);
}
function detail(label,value,html=false){return value?'<div class="detail"><div class="label">'+e(label)+'</div><div class="value">'+(html?value:e(value))+'</div></div>':''}
function clickableMail(email){return '<a href="mailto:'+e(encodeURIComponent(email.replace(/[\r\n]/g,'')).replace(/%40/g,'@'))+'">'+e(email)+'</a>'}
function clickablePhone(phone){return '<a href="tel:'+e(phone.replace(/[^+0-9,;]/g,''))+'">'+e(phone)+'</a>'}
function clickableWeb(value){const u=safeURL(value);return u?'<a href="'+e(u)+'" target="_blank" rel="noopener noreferrer">'+e(value)+'</a>':e(value)}
function openProfile(id){
 const c=C.getContact(db,id);if(!c)return;
 const last=C.latestInteraction(db,id),due=C.nextFollow(db,c),related=db.links.filter(l=>l.a===id||l.b===id),tasks=db.tasks.filter(t=>t.contactId===id&&!t.done).sort((a,b)=>a.due.localeCompare(b.due)),ints=db.interactions.filter(i=>i.contactId===id).sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt.localeCompare(a.createdAt)),events=db.events.filter(ev=>c.eventIds.includes(ev.id)||ints.some(i=>i.eventId===ev.id)),opps=db.opportunities.filter(o=>o.contactId===id),addr=[c.address,c.address2,[c.city,c.state,c.postalCode].filter(Boolean).join(', '),c.country].filter(Boolean).join('\n');
 const detailHtml=detail('Email',c.email&&clickableMail(c.email),true)+detail('Phone',c.phone&&clickablePhone(c.phone),true)+detail('Alternate email',c.alternateEmail&&clickableMail(c.alternateEmail),true)+detail('Alternate phone',c.alternatePhone&&clickablePhone(c.alternatePhone),true)+detail('Company',c.company)+detail('Position',c.role)+detail('Industry',c.industry)+detail('Preferred name',c.preferredName)+detail('Address',addr)+detail('Birthday',c.birthday&&C.fmtDate(c.birthday,{month:'long',day:'numeric'}))+detail(c.importantDateLabel||'Important date',c.importantDate&&dateText(c.importantDate))+detail('Website',c.website&&clickableWeb(c.website),true)+detail('Social profile',c.social&&clickableWeb(c.social),true)+detail('Date met',c.metDate&&dateText(c.metDate))+detail('How you met',c.metAt)+detail('Preferred channel',c.preferredChannel)+detail('Added',dateText(C.dateKey(new Date(c.createdAt))))+detail('Last interaction',last?dateText(last.date):'Not recorded')+detail('Frequency',c.cadence?'Every '+c.cadence+' days':'Not recurring');
 const body='<div class="contact-hero">'+avatar(c,'lg')+'<div class="flex1"><div class="profile-name">'+e(C.displayName(c))+'</div><div class="meta">'+e([c.role,c.company].filter(Boolean).join(' · ')||'Contact')+'</div><div class="status-row" style="margin-top:6px">'+c.categories.map(k=>chip(k)).join('')+'</div></div>'+iconBtn('star','favorite-profile',c.id,c.favorite?'Remove favorite':'Add favorite',c.favorite?'starred':'')+'</div><div class="profile-actions">'+btn('Log interaction','new-interaction-contact',{id,icon:'message',kind:'primary'})+btn('Schedule follow-up','schedule',{id,icon:'clock'})+btn('Edit','edit-contact',{id,icon:'edit'})+'</div>'+
 '<div class="callout">'+ic('clock','lg')+'<div class="flex1"><strong>Next relationship follow-up</strong><div class="meta">'+(due?dateText(due):'Not scheduled')+'</div></div>'+dueChip(due)+'</div>'+
 '<div class="profile-panel"><div class="card-head"><h2>Contact information</h2></div><div class="profile-details">'+detailHtml+'</div>'+(c.tags.length?'<div class="categories" style="margin-top:12px">'+c.tags.map(k=>chip('#'+k,'outline')).join('')+'</div>':'')+'</div>'+
 (c.notes?'<div class="profile-panel"><div class="card-head"><h2>Notes</h2></div><p class="profile-note">'+e(c.notes)+'</p></div>':'')+
 '<div class="profile-panel"><div class="card-head"><h2>Open commitments</h2>'+btn('Add','new-task-contact',{id,icon:'plus',sm:true})+'</div>'+(tasks.length?tasks.map(t=>taskRow(t,true)).join(''):'<p class="meta">No open commitments.</p>')+'</div>'+
 '<div class="profile-panel"><div class="card-head"><h2>Interaction history</h2>'+btn('Log','new-interaction-contact',{id,icon:'plus',sm:true})+'</div>'+(ints.length?ints.map(i=>activityRow(i,{hideContact:true})).join(''):'<p class="meta">No interactions recorded yet.</p>')+'</div>'+
 '<div class="profile-panel"><div class="card-head"><h2>Known connections</h2>'+btn('Add link','new-link-contact',{id,icon:'plus',sm:true})+'</div>'+(related.length?related.map(l=>'<div class="profile-rel row"><div class="flex1">'+contactLink(l.a===id?l.b:l.a)+'<div class="meta">'+e(l.type)+(l.notes?' · '+e(l.notes):'')+'</div></div>'+iconBtn('edit','edit-link',l.id,'Edit connection')+'</div>').join(''):'<p class="meta">No connections recorded.</p>')+'</div>'+
 '<div class="profile-panel"><div class="card-head"><h2>Events & opportunities</h2>'+btn('New opportunity','new-opportunity-contact',{id,icon:'plus',sm:true})+'</div>'+(events.map(ev=>'<div class="profile-rel row"><div class="flex1"><button class="link-text" data-action="event-detail" data-id="'+e(ev.id)+'">'+e(ev.name)+'</button><div class="meta">'+dateText(ev.date)+'</div></div>'+ic('calendar','sm')+'</div>').join('')||'')+(opps.map(o=>'<div class="profile-rel row"><div class="flex1"><button class="link-text" data-action="edit-opportunity" data-id="'+e(o.id)+'">'+e(o.title)+'</button><div class="meta">'+e(o.stage)+'</div></div>'+ic('briefcase','sm')+'</div>').join('')||'')+(!events.length&&!opps.length?'<p class="meta">No linked events or opportunities.</p>':'')+'</div>';
 if(openDialog('Contact profile','',body,btn('Close','close-modal',{kind:'secondary'}),null,true))modal.dataset.profileId=id
}
function ensureContacts(){if(db.contacts.length)return true;notify('Add a contact first.',true);openContactForm();return false}
function openInteractionForm({id='',contactId='',relationship=false,eventId=''}={}){
 if(!ensureContacts())return;
 const i=id?db.interactions.find(x=>x.id===id):null;
 const v=i||{contactId,date:C.today(),type:'Meeting',title:relationship?'Follow-up conversation':'',notes:'',eventId};
 const body='<div class="form-grid">'+field('contactId','Contact',v.contactId,{options:chooseContacts(v.contactId,false),required:true,full:true})+field('date','Date',v.date,{type:'date',required:true,max:C.today()})+field('type','Interaction type',v.type,{options:C.INTERACTION_TYPES})+field('title','What happened?',v.title,{required:true,full:true,placeholder:'Short summary'})+field('notes','Conversation notes',v.notes,{type:'textarea',full:true,maxlen:20000,placeholder:'What did you learn, discuss or promise?'})+field('eventId','Related event',v.eventId,{options:chooseEvents(),full:true})+'</div><details class="form-section" '+(relationship?'open':'')+'><summary>Next follow-up</summary><div class="form-grid">'+field('schedule','Override next follow-up','',{type:'date',full:true,help:'If left blank, a new interaction clears an older due date and uses the contact frequency.'})+'</div></details>';
 openDialog(i?'Edit interaction':relationship?'Record completed follow-up':'Log interaction',relationship?'Record what actually happened, then plan the next contact.':'Capture the details you will want to remember.',body,formFooter(i?'Save changes':'Save interaction',i?'delete-interaction':'',i?.id),{kind:'interaction',id,contactId:v.contactId,relationship})
}
function openSchedule(id){
 const c=C.getContact(db,id);if(!c)return;
 const body='<div class="form-grid">'+field('date','Next follow-up',c.nextFollowUp,{type:'date',full:true,help:'Leave blank to use the recurring schedule, or turn off frequency below. Current calculated date: '+(C.nextFollow(db,c)?dateText(C.nextFollow(db,c)):'not scheduled')+'.'})+field('cadence','Contact frequency',String(c.cadence),{full:true,options:[['0','No recurring follow-up'],['7','Weekly'],['14','Every two weeks'],['30','Monthly'],['60','Every two months'],['90','Quarterly'],['180','Every six months'],['365','Yearly'],...(![0,7,14,30,60,90,180,365].includes(c.cadence)?[[String(c.cadence),'Every '+c.cadence+' days']]:[])]})+'</div>';
 openDialog('Schedule follow-up',C.displayName(c),body,formFooter('Save schedule'),{kind:'schedule',id})
}
function openTaskForm(id='',contactId=''){
 const t=id?db.tasks.find(x=>x.id===id):null,v=t||{contactId,due:C.today(),title:'',notes:''};
 const body='<div class="form-grid">'+field('title','Commitment / next action',v.title,{required:true,full:true,placeholder:'e.g., Send résumé or make an introduction'})+field('contactId','Related contact',v.contactId,{options:chooseContacts(v.contactId),full:true})+field('due','Due date',v.due,{type:'date',required:true,full:true})+field('notes','Details',v.notes,{type:'textarea',full:true,maxlen:20000})+'</div>';
 openDialog(t?'Edit commitment':'New commitment','Keep track of the things you intend to do.',body,formFooter(t?'Save changes':'Create commitment',t?'delete-task':'',t?.id),{kind:'task',id,contactId:v.contactId})
}
function openEventForm(id=''){
 const ev=id?C.getEvent(db,id):null,v=ev||{date:C.today(),name:'',location:'',notes:''};
 const body='<div class="form-grid">'+field('name','Event name',v.name,{required:true,full:true,placeholder:'e.g., Career fair'})+field('date','Event date',v.date,{required:true,type:'date'})+field('location','Location',v.location)+field('notes','Notes',v.notes,{type:'textarea',full:true,maxlen:20000})+'</div>';
 openDialog(ev?'Edit event':'New networking event','Group contacts around the places where you met.',body,formFooter(ev?'Save changes':'Create event',ev?'delete-event':'',ev?.id),{kind:'event',id})
}
function openEventDetail(id){
 const ev=C.getEvent(db,id);if(!ev)return;const people=db.contacts.filter(c=>c.eventIds.includes(id)||db.interactions.some(i=>i.contactId===c.id&&i.eventId===id));
 const body='<div class="row between"><div><div class="profile-name">'+e(ev.name)+'</div><p class="meta">'+dateText(ev.date)+(ev.location?' · '+e(ev.location):'')+'</p></div>'+btn('Edit','edit-event',{id,icon:'edit',sm:true})+'</div>'+(ev.notes?'<p class="profile-note" style="margin-top:12px">'+e(ev.notes)+'</p>':'')+'<div class="profile-panel"><div class="card-head"><h2>People met at this event</h2>'+btn('Add existing','event-add-existing',{id,icon:'plus',sm:true})+'</div>'+(people.length?people.map(c=>'<div class="person-row"><button class="person-content" data-action="profile" data-id="'+e(c.id)+'">'+avatar(c,'sm')+'<div class="flex1"><strong>'+e(C.displayName(c))+'</strong><div class="meta">'+e(c.company)+'</div></div></button>'+iconBtn('x','event-remove-contact',c.id,'Unlink contact from event')+'</div>').join(''):'<p class="meta">No linked contacts yet.</p>')+'</div>';
 if(openDialog('Event details','',body,btn('Add new contact','new-contact-event',{id,kind:'primary',icon:'plus'}),null))modal.dataset.eventId=id;
}
function openAddExistingEvent(id){const ev=C.getEvent(db,id);if(!ev)return;const choices=C.searchContacts(db,{}).filter(c=>!c.eventIds.includes(id));if(!choices.length){notify('No unlinked contacts available.',true);return}
 openDialog('Add contact to event',ev.name,'<div class="form-grid">'+field('contactId','Contact','',{full:true,required:true,options:[['','Choose contact'],...choices.map(c=>[c.id,C.displayName(c)])]})+'</div>',formFooter('Link contact'),{kind:'event-link',id})
}
function openOpportunityForm(id='',contactId='',stage='Identified'){
 const o=id?db.opportunities.find(x=>x.id===id):null,v=o||{title:'',company:'',contactId,type:'Career',stage,due:'',nextAction:'',notes:''};
 const body='<div class="form-grid">'+field('title','Opportunity',v.title,{required:true,full:true,placeholder:'e.g., Sales internship introduction'})+field('company','Company / organization',v.company,{full:true})+field('contactId','Linked contact',v.contactId,{options:chooseContacts(v.contactId),full:true})+field('type','Type',v.type,{options:['Career','Business','Mentorship','Academic','Personal','Other',...(!['Career','Business','Mentorship','Academic','Personal','Other'].includes(v.type)?[v.type]:[])]})+field('stage','Stage',v.stage,{options:C.STAGES})+field('due','Target date',v.due,{type:'date',full:true})+field('nextAction','Next action',v.nextAction,{full:true,placeholder:'What is the next concrete step?'})+field('notes','Notes',v.notes,{type:'textarea',full:true})+'</div>';
 openDialog(o?'Edit opportunity':'New opportunity','Track what you are working towards.',body,formFooter(o?'Save changes':'Create opportunity',o?'delete-opportunity':'',o?.id),{kind:'opportunity',id,contactId})
}
function openLinkForm(id='',contactId=''){
 if(db.contacts.length<2){notify('Add at least two contacts before recording a connection.',true);return}
 const l=id?db.links.find(x=>x.id===id):null,v=l||{a:contactId,b:'',type:'Know each other',notes:''};
 const body='<div class="form-grid">'+field('a','First person',v.a,{options:chooseContacts(v.a,false),required:true,full:true})+field('b','Second person',v.b,{options:chooseContacts(v.b,false),required:true,full:true})+field('type','Relationship',v.type,{full:true,options:['Know each other','Introduced by','Worked together','Same organization','Mentorship','Business partnership','Friends','Other',...(!['Know each other','Introduced by','Worked together','Same organization','Mentorship','Business partnership','Friends','Other'].includes(v.type)?[v.type]:[])]})+field('notes','Context',v.notes,{full:true,type:'textarea',placeholder:'How do you know they are connected?'})+'</div>';
 openDialog(l?'Edit recorded connection':'Record a connection','Only record relationships you know about.',body,formFooter(l?'Save changes':'Add connection',l?'delete-link':'',l?.id),{kind:'link',id,contactId})
}
function openPreferences(){
 const s=db.settings;
 openDialog('Workspace preferences','Set a weekly intention that feels realistic.','<div class="form-grid">'+field('name','Your first name',s.name,{maxlen:80,full:true,placeholder:'Optional'})+field('weeklyGoal','Weekly interaction goal',s.weeklyGoal,{type:'number',required:true,min:1,max:100,full:true})+'</div><label class="check-inline"><input type="checkbox" name="achievements" '+(s.achievements?'checked':'')+'> Celebrate milestones when achieved</label>',formFooter('Save preferences'),{kind:'preferences'})
}
function openInstall(){
 if(installEvent){installEvent.prompt();installEvent.userChoice.then(()=>{installEvent=null;render()});return}
 openDialog('Install Telar','Use the app from your Home Screen.','<div class="stack"><h3>iPhone / iPad</h3><p class="helptext">Open the HTTPS-hosted app in Safari. Use the Share menu, choose Add to Home Screen, and tap Add. Launch it while online at least once to cache the app shell.</p><h3>Mac / desktop</h3><p class="helptext">Use Safari’s Add to Dock option or the Install App option in a compatible browser. Your data stays in that browser or installed instance.</p><div class="notice">'+ic('info')+'<span>Save a JSON backup before changing hosting domains, clearing browser data or switching devices.</span></div></div>',btn('Done','close-modal',{kind:'primary'}))
}
function openMore(){openDialog('More','', '<div class="more-menu">'+NAV.slice(4).map(x=>navItem(...x)).join('')+'</div>',btn('Close','close-modal'))}
function openTaskActions(id){const t=db.tasks.find(x=>x.id===id);if(!t)return;openDialog('Commitment actions',t.title,'<div class="stack">'+btn('Edit commitment','edit-task',{id,icon:'edit'})+btn(t.done?'Reopen commitment':'Mark completed','toggle-task',{id,icon:'check-circle',kind:'primary'})+btn('Delete commitment','delete-task',{id,icon:'trash',kind:'danger'})+'</div>',btn('Cancel','close-modal'))}
function openRelActions(id){const c=C.getContact(db,id);if(!c)return;openDialog('Follow-up actions',C.displayName(c),'<div class="stack">'+btn('Record completed follow-up','complete-relationship',{id,icon:'check-circle',kind:'primary'})+btn('Reschedule','schedule',{id,icon:'calendar'})+btn('View contact','profile',{id,icon:'users'})+'</div>',btn('Cancel','close-modal'))}
function downloadFile(name,contents,mime){const blob=new Blob([contents],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function exportBackup(){
 db.settings.lastBackup=C.today();save();downloadFile('telar-backup-'+C.today()+'.json',JSON.stringify(C.exportBackup(db),null,2),'application/json');render();notify('Backup file generated. Save it somewhere safe.')
}
function exportCSV(){downloadFile('telar-contacts-'+C.today()+'.csv','\uFEFF'+C.contactsCSV(db.contacts),'text/csv;charset=utf-8');notify('Contact CSV file generated.')}
function openImport(kind){
 const backup=kind==='backup';
 openDialog(backup?'Restore Telar backup':'Import contacts from CSV',backup?'Restore a previously exported full workspace.':'Add contacts from a spreadsheet without writing to another service.',
 '<div class="stack"><div class="notice '+(backup?'warning':'')+'">'+ic('info')+'<span>'+(backup?'Restoring replaces the entire current workspace. Export a backup first.':'Existing contacts with the same email (or matching name and company when email is absent) are skipped. No existing contact is overwritten.')+'</span></div><div class="field"><label for="f-file">Choose '+(backup?'JSON backup':'CSV contact file')+'</label><input id="f-file" name="file" type="file" required accept="'+(backup?'.json,application/json':'.csv,text/csv')+'"></div>'+(!backup?'<button type="button" class="btn btn-secondary" data-action="csv-template">'+ic('download')+' Download CSV template</button><p class="helptext">The first row should include name, firstName or lastName. Standard Telar contact fields and common contact export headings are accepted. Dates must be YYYY-MM-DD; use commas inside quoted tags.</p>':'')+'</div>',
 btn('Cancel','close-modal')+'<button class="btn btn-primary" type="submit">'+ic('upload')+(backup?'Review & restore':'Review & import')+'</button>',{kind:backup?'restore':'import-csv'})
}
function openReset(){openDialog('Reset this workspace','This action is permanent unless you have a backup.','<div class="notice warning">'+ic('info')+'<span>All contacts, interactions, commitments, events, opportunities and connections will be removed from this workspace.</span></div>'+field('confirm','Type RESET to confirm','',{required:true,full:true,placeholder:'RESET'}),btn('Cancel','close-modal')+'<button class="btn btn-danger" type="submit">'+ic('trash')+' Reset workspace</button>',{kind:'reset'})}
function confirmDelete(kind,id){
 const record=kind==='contact'?C.getContact(db,id):db[{interaction:'interactions',task:'tasks',event:'events',opportunity:'opportunities',link:'links'}[kind]]?.find(x=>x.id===id);if(!record)return;
 const msg=kind==='contact'?'Delete '+C.displayName(record)+'? This also removes their interactions, linked commitments and network links. Opportunities are kept but unlinked.':kind==='event'?'Delete this event? Contacts and interactions are kept, but links to this event are removed.':'Delete this '+(kind==='task'?'commitment':kind==='link'?'connection':kind)+'?';
 if(!confirm(msg))return;modalDirty=false;closeModal(false);mutate(()=>{if(kind==='contact')C.removeContact(db,id);else if(kind==='event')C.removeEvent(db,id);else{const key={interaction:'interactions',task:'tasks',opportunity:'opportunities',link:'links'}[kind];db[key]=db[key].filter(x=>x.id!==id)}},'Deleted')
}
function resetFilters(){filters={q:'',category:'all',tag:'all',sort:'name',favorite:false,dateField:'metDate',from:'',to:''};render()}
function refreshResults(){const el=document.querySelector('#contact-results');if(el)el.innerHTML=contactResults()}
function resetModalDirty(){modalDirty=false}
let busy=false;
async function handleForm(form){
 if(busy||!modalMeta)return;busy=true;
 const meta=modalMeta,fd=new FormData(form),r=data(form);
 try{
  if(meta.kind==='contact'){
   const old=meta.id?C.getContact(db,meta.id):null;
   r.categories=fd.getAll('categories');r.eventIds=fd.getAll('eventIds');r.favorite=fd.has('favorite');if(meta.eventId&&!r.eventIds.includes(meta.eventId))r.eventIds.push(meta.eventId);
   const contact=C.contactRecord(r,old);if(contact.metDate>C.today())throw Error('Date met cannot be in the future.');
   const possible=db.contacts.find(c=>c.id!==contact.id&&((contact.email&&C.normalize(c.email)===C.normalize(contact.email))||(C.normalize(C.displayName(c))===C.normalize(C.displayName(contact))&&C.normalize(c.company)===C.normalize(contact.company))));
   if(possible&&!confirm('A possible duplicate exists: '+C.displayName(possible)+'. Save this as a separate contact?'))return;
   resetModalDirty();closeModal(false);mutate(()=>C.upsert(db,'contacts',contact),old?'Contact updated':'Connection saved');openProfile(contact.id)
  }else if(meta.kind==='interaction'){
   const old=meta.id?db.interactions.find(x=>x.id===meta.id):null;const i=C.interactionRecord(r,old);if(!C.getContact(db,i.contactId))throw Error('Select a contact.');if(i.eventId&&!C.getEvent(db,i.eventId))throw Error('Select a valid event.');
   if(r.schedule&&!C.validDate(r.schedule))throw Error('Choose a valid follow-up date.');
   resetModalDirty();closeModal(false);mutate(()=>{C.upsert(db,'interactions',i);const c=C.getContact(db,i.contactId);if(r.schedule)c.nextFollowUp=r.schedule;else if(!old&&c.nextFollowUp&&(meta.relationship||i.date>=c.nextFollowUp))c.nextFollowUp='';if(i.eventId&&!c.eventIds.includes(i.eventId))c.eventIds.push(i.eventId);c.updatedAt=C.stamp()},old?'Interaction updated':'Interaction logged');
   if(meta.contactId||meta.relationship)openProfile(i.contactId)
  }else if(meta.kind==='schedule'){
   const c=C.getContact(db,meta.id);if(!c)throw Error('Contact not found.');if(r.date&&!C.validDate(r.date))throw Error('Choose a valid date.');
   const schedule=r.date||'',cadence=Math.min(730,Math.max(0,Number(r.cadence)||0));resetModalDirty();closeModal(false);mutate(()=>{c.nextFollowUp=schedule;c.cadence=cadence;c.updatedAt=C.stamp()},'Follow-up schedule updated');openProfile(c.id)
  }else if(meta.kind==='task'){
   const old=meta.id?db.tasks.find(x=>x.id===meta.id):null;const t=C.taskRecord({...r,done:old?.done||false,completedAt:old?.completedAt},old);
   if(t.contactId&&!C.getContact(db,t.contactId))throw Error('Select a valid contact.');
   resetModalDirty();closeModal(false);mutate(()=>C.upsert(db,'tasks',t),old?'Commitment updated':'Commitment created');if(meta.contactId&&t.contactId)openProfile(t.contactId)
  }else if(meta.kind==='event'){
   const old=meta.id?C.getEvent(db,meta.id):null;const ev=C.eventRecord(r,old);
   resetModalDirty();closeModal(false);mutate(()=>C.upsert(db,'events',ev),old?'Event updated':'Event created');openEventDetail(ev.id)
  }else if(meta.kind==='event-link'){
   const c=C.getContact(db,r.contactId);if(!c||!C.getEvent(db,meta.id))throw Error('Select a valid contact and event.');
   resetModalDirty();closeModal(false);mutate(()=>{if(!c.eventIds.includes(meta.id))c.eventIds.push(meta.id);c.updatedAt=C.stamp()},'Contact linked to event');openEventDetail(meta.id)
  }else if(meta.kind==='opportunity'){
   const old=meta.id?db.opportunities.find(x=>x.id===meta.id):null,o=C.opportunityRecord(r,old);if(o.contactId&&!C.getContact(db,o.contactId))throw Error('Select a valid contact.');
   resetModalDirty();closeModal(false);mutate(()=>C.upsert(db,'opportunities',o),old?'Opportunity updated':'Opportunity created');if(meta.contactId&&o.contactId)openProfile(o.contactId)
  }else if(meta.kind==='link'){
   const old=meta.id?db.links.find(x=>x.id===meta.id):null,l=C.linkRecord(r,old);if(!C.getContact(db,l.a)||!C.getContact(db,l.b))throw Error('Select two valid contacts.');
   if(db.links.some(x=>x.id!==l.id&&((x.a===l.a&&x.b===l.b)||(x.a===l.b&&x.b===l.a))))throw Error('These people already have a recorded connection. Edit that link instead.');
   resetModalDirty();closeModal(false);mutate(()=>C.upsert(db,'links',l),old?'Connection updated':'Connection mapped');if(meta.contactId)openProfile(meta.contactId)
  }else if(meta.kind==='preferences'){
   const goal=Number(r.weeklyGoal);if(!Number.isInteger(goal)||goal<1||goal>100)throw Error('Choose a goal between 1 and 100.');
   resetModalDirty();closeModal(false);mutate(()=>{db.settings.name=C.clean(r.name,80);db.settings.weeklyGoal=goal;db.settings.achievements=fd.has('achievements')},'Preferences saved')
  }else if(meta.kind==='restore'||meta.kind==='import-csv'){
   const f=fd.get('file');if(!(f instanceof File)||!f.size)throw Error('Choose a file.');if(f.size>20*1024*1024)throw Error('File exceeds the 20 MB import limit.');
   const txt=await f.text();if(modalMeta!==meta)return;
   if(meta.kind==='restore'){
    let raw;try{raw=JSON.parse(txt)}catch{throw Error('The file is not valid JSON.')}
    const fresh=C.validateBackup(raw);if(!confirm('Restore this backup with '+fresh.contacts.length+' contacts, '+fresh.interactions.length+' interactions and '+fresh.tasks.length+' commitments? Current workspace records will be replaced.'))return;
    resetModalDirty();closeModal(false);if(!demo)rawRecovery='';db=fresh;const ok=save();filters.category='all';filters.tag='all';networkFocus='';networkFilter='all';render();notify(ok?'Backup restored':'Backup restored to memory only — storage failed.',!ok);
   }else{
    const p=C.prepareCSV(db,txt);
    if(!p.added.length){throw Error('No new contacts found. '+p.duplicates+' duplicates; '+p.invalid+' invalid rows.')}
    if(!confirm('Import '+p.added.length+' contacts? '+p.duplicates+' duplicates and '+p.invalid+' invalid rows will be skipped.'))return;
    resetModalDirty();closeModal(false);mutate(()=>{db.contacts.push(...p.added);for(const c of p.added)for(const k of c.categories)if(!db.settings.categories.includes(k))db.settings.categories.push(k)},p.added.length+' contacts imported')
   }
  }else if(meta.kind==='reset'){
   if(r.confirm!=='RESET')throw Error('Type RESET exactly to proceed.');if(!demo)rawRecovery='';db=C.newDB();const ok=save();resetModalDirty();closeModal(false);resetFilters();notify(ok?'Workspace reset':'Workspace reset in memory only — storage failed.',!ok)
  }
 }catch(err){formError(err.message||'Something went wrong.')}finally{busy=false}
}
function toggleTask(id){
 const t=db.tasks.find(x=>x.id===id);if(!t)return;const profileId=modal.open?modal.dataset.profileId:'';if(modal.open)closeModal(false);const was=t.done;
 mutate(()=>{t.done=!was;t.completedAt=t.done?C.stamp():'';t.updatedAt=C.stamp()},was?'Commitment reopened':'Commitment completed', {quiet:was});
 if(profileId&&C.getContact(db,profileId))openProfile(profileId)
}
function startDemo(){if(demo)return;if(modal.open&&!closeModal())return;realDB=db;db=C.demoDB();demo=true;filters={q:'',category:'all',tag:'all',sort:'name',favorite:false,dateField:'metDate',from:'',to:''};networkFocus='';networkFilter='all';navigate('home');notify('Demo workspace opened. Your real data is unchanged.')}
function exitDemo(){if(!demo)return;if(modal.open&&!closeModal())return;db=realDB||C.newDB();realDB=null;demo=false;filters={q:'',category:'all',tag:'all',sort:'name',favorite:false,dateField:'metDate',from:'',to:''};networkFocus='';networkFilter='all';navigate('home');notify('Returned to your real workspace.')}
function removeCategory(name){if(!confirm('Remove the circle "'+name+'"? Contacts will be kept.'))return;mutate(()=>{db.settings.categories=db.settings.categories.filter(c=>c!==name);db.contacts.forEach(c=>{c.categories=c.categories.filter(k=>k!==name)});if(filters.category===name)filters.category='all';if(networkFilter===name)networkFilter='all'},'Circle removed')}
function action(act,id,el){
 if(act==='nav'){if(modal.open&&!closeModal())return;navigate(id)}
 else if(act==='close-modal')closeModal();
 else if(act==='more')openMore();
 else if(act==='global-search'){if(modal.open&&!closeModal())return;navigate('contacts');document.getElementById('people-search')?.focus()}
 else if(act==='new-contact')openContactForm();
 else if(act==='new-contact-event')openContactForm('',id);
 else if(act==='edit-contact')openContactForm(id);
 else if(act==='profile')openProfile(id);
 else if(act==='favorite'||act==='favorite-profile'){const c=C.getContact(db,id);if(!c)return;mutate(()=>{c.favorite=!c.favorite;c.updatedAt=C.stamp()},c.favorite?'Removed from favorites':'Added to favorites');if(act==='favorite-profile')openProfile(id)}
 else if(act==='toggle-filters'){showFilters=!showFilters;render()}
 else if(act==='reset-filters')resetFilters();
 else if(act==='follow-tab'){followTab=id;render()}
 else if(act==='journal-tab'){journalTab=id;journalSearch='';render()}
 else if(act==='new-interaction')openInteractionForm();
 else if(act==='new-interaction-contact')openInteractionForm({contactId:id});
 else if(act==='complete-relationship')openInteractionForm({contactId:id,relationship:true});
 else if(act==='edit-interaction')openInteractionForm({id});
 else if(act==='schedule')openSchedule(id);
 else if(act==='relationship-actions')openRelActions(id);
 else if(act==='new-task')openTaskForm();
 else if(act==='new-task-contact')openTaskForm('',id);
 else if(act==='edit-task')openTaskForm(id);
 else if(act==='toggle-task')toggleTask(id);
 else if(act==='task-actions')openTaskActions(id);
 else if(act==='new-event')openEventForm();
 else if(act==='edit-event')openEventForm(id);
 else if(act==='event-detail')openEventDetail(id);
 else if(act==='event-add-existing')openAddExistingEvent(id);
 else if(act==='event-remove-contact'){const evId=modal.dataset.eventId,c=C.getContact(db,id);if(!c||!evId)return;if(!confirm('Unlink this contact and their associated interactions from this event? Records are kept.'))return;mutate(()=>{c.eventIds=c.eventIds.filter(x=>x!==evId);db.interactions.forEach(i=>{if(i.contactId===id&&i.eventId===evId)i.eventId=''})},'Contact unlinked from event');openEventDetail(evId)}
 else if(act==='new-opportunity')openOpportunityForm();
 else if(act==='new-opportunity-stage')openOpportunityForm('','',id);
 else if(act==='new-opportunity-contact')openOpportunityForm('',id);
 else if(act==='edit-opportunity')openOpportunityForm(id);
 else if(act==='new-link')openLinkForm();
 else if(act==='new-link-contact')openLinkForm('',id);
 else if(act==='edit-link')openLinkForm(id);
 else if(act==='focus-network'){networkFocus=id;render()}
 else if(act==='preferences')openPreferences();
 else if(act==='export-backup')exportBackup();
 else if(act==='export-csv')exportCSV();
 else if(act==='import-backup')openImport('backup');
 else if(act==='import-csv')openImport('csv');
 else if(act==='csv-template'){downloadFile('telar-import-template.csv',C.CSV_COLUMNS.join(',')+'\r\n','text/csv;charset=utf-8');notify('CSV template generated.')}
 else if(act==='recover'){if(rawRecovery)downloadFile('telar-recovery.json',rawRecovery,'application/json')}
 else if(act==='reset-data')openReset();
 else if(act==='remove-category')removeCategory(id);
 else if(act==='install')openInstall();
 else if(act==='start-demo')startDemo();
 else if(act==='exit-demo')exitDemo();
 else if(act.startsWith('delete-'))confirmDelete(act.slice(7),id);
}
document.addEventListener('click',ev=>{const target=ev.target.closest('[data-action]');if(!target||target.disabled)return;ev.preventDefault();try{action(target.dataset.action,target.dataset.id||'',target)}catch(err){console.error(err);notify('Could not complete that action: '+err.message,true)}});
document.addEventListener('input',ev=>{
 const target=ev.target;
 if(target.id==='people-search'){filters.q=target.value;refreshResults()}
 else if(target.id==='journal-search'){journalSearch=target.value;const box=document.querySelector('#journal-results');if(box)box.innerHTML=journalTab==='interactions'?journalInteractions():eventCards()}
 if(modal.open&&target.closest('#modal-form'))modalDirty=true
});
document.addEventListener('change',ev=>{
 const target=ev.target;
 if(target.dataset.filter){const k=target.dataset.filter;filters[k]=target.type==='checkbox'?target.checked:target.value;refreshResults()}
 else if(target.name==='opp-filter'){opportunityFilter=target.value;render()}
 else if(target.name==='network-filter'){networkFilter=target.value;networkFocus='';render()}
 else if(target.name==='network-focus'){networkFocus=target.value;render()}
 else if(target.dataset.stageId){const o=db.opportunities.find(x=>x.id===target.dataset.stageId);if(o&&C.STAGES.includes(target.value))mutate(()=>{o.stage=target.value;o.updatedAt=C.stamp()},target.value==='Completed'?'Opportunity completed':'Stage updated')}
 else if(target.id==='achievement-toggle')mutate(()=>{db.settings.achievements=target.checked},target.checked?'Celebrations enabled':'Celebrations disabled',{quiet:true});
 if(modal.open&&target.closest('#modal-form'))modalDirty=true
});
document.addEventListener('submit',ev=>{
 if(ev.target.id==='modal-form'){ev.preventDefault();handleForm(ev.target)}
 else if(ev.target.id==='category-form'){ev.preventDefault();const name=C.clean(new FormData(ev.target).get('category'),100);if(!name)return;if(db.settings.categories.some(c=>C.normalize(c)===C.normalize(name))){notify('That circle already exists.',true);return}if(db.settings.categories.length>=80){notify('Maximum of 80 circles.',true);return}mutate(()=>db.settings.categories.push(name),'Circle created')}
});
modal.addEventListener('cancel',ev=>{ev.preventDefault();closeModal()});
document.addEventListener('keydown',ev=>{if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();action('global-search','')}});
window.addEventListener('resize',()=>{if(view==='network')requestAnimationFrame(drawNetwork)});
window.addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();installEvent=ev;if(view==='settings')render()});
window.addEventListener('appinstalled',()=>{installEvent=null;notify('Telar installed.')});
if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Offline app registration failed:',err.message))})}
render();
