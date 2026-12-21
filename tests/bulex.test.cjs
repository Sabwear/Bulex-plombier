const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');
// A test-local TS loader avoids adding a package or altering the application's runtime.
const resolve = Module._resolveFilename;
Module._resolveFilename = function (id,...args) {return resolve.call(this,id.startsWith('@/')?path.join(process.cwd(),id.slice(2)):id,...args)};
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX}}).outputText,filename);
require.extensions['.tsx']=require.extensions['.ts'];
require.extensions['.css']=()=>{};
const {NextRequest}=require('next/server');
let seoRequestHeaders=new Headers({host:'localhost:3001'});
require('next/headers').headers=async()=>seoRequestHeaders;
const {bulexMiddleware}=require('../config/bulex/middleware.ts');
const {href,alternatePath,parsePublicPath}=require('../config/bulex/routes.ts');
const {getServices,getSolutions}=require('../config/bulex/content.ts');
const {getAdvice,adviceAlternate}=require('../config/bulex/advice.ts');
const {getCities}=require('../data/city-data.ts');
const {validateBulexRequest,bulexConfirmation}=require('../lib/mail/bulex-request.ts');
function request(p,cookie){return new NextRequest('http://localhost:3001'+p,{headers:cookie?{cookie}:undefined})}
function destination(response){return new URL(response.headers.get('location')||response.headers.get('x-middleware-rewrite')).pathname}
test('Dutch is the unprefixed default with no automatic Accept-Language redirect on /',()=>{
 for(const headers of [{},{'accept-language':'nl-BE'},{'accept-language':'en'},{'accept-language':'fr'},{cookie:'BULEX_LOCALE=nl','accept-language':'en'}]){const result=bulexMiddleware(new NextRequest('http://localhost:3001/',{headers}));assert.equal(destination(result),'/bulex/nl');assert.equal(result.headers.get('x-middleware-request-x-bulex-locale'),'nl');}
 for(const [old,target] of [['/nl','/'],['/nl/contact','/contact'],['/nl/diensten/bulex-herstelling-belgie','/diensten/bulex-herstelling-belgie'],['/nl/loodgieter-antwerpen','/loodgieter/antwerpen']]){const result=bulexMiddleware(request(old));assert.equal(result.status,308);assert.equal(destination(result),target);}
 assert.equal(destination(bulexMiddleware(request('/en/services/boiler-repair'))),'/bulex/en/services/boiler-repair');
 assert.equal(destination(bulexMiddleware(request('/fr/services/reparation-bulex-belgique'))),'/bulex/fr/services/reparation-bulex-belgique');
 assert.equal(new URL(bulexMiddleware(request('/nl/contact?ref=test')).headers.get('location')).search,'?ref=test');
});
test('French is a first-class public locale and legacy Vaillant French URLs redirect to canonical /fr/*',()=>{
 for(const [publicFr,internal] of [['/fr','/bulex/fr'],['/fr/contact','/bulex/fr/contact'],['/fr/demande-devis','/bulex/fr/demande-devis']]){const res=bulexMiddleware(request(publicFr));assert.equal(destination(res),internal);assert.equal(res.headers.get('x-middleware-request-x-bulex-locale'),'fr');}
 for(const [from,to] of [['/fr/services/reparation-vaillant-bruxelles','/fr/services/reparation-bulex-belgique'],['/fr/services/contrat-entretien-vaillant','/fr/services/entretien-chaudiere-bulex'],['/fr/plombier/anvers','/fr/plombier/antwerpen'],['/fr/brussel','/fr/plombier/brussel']])assert.equal(destination(bulexMiddleware(request(from))),to);
 assert.equal(new URL(bulexMiddleware(request('/fr/plombier/anvers?ref=test')).headers.get('location')).search,'?ref=test');
});
test('All service, solution and advice language links round-trip across NL, EN and FR',()=>{for(const key of ['services','solutions','blog']){const getter={services:getServices,solutions:getSolutions,blog:getAdvice}[key];for(const record of getter('nl')){const dutch=href('nl',key,record.slug);for(const target of ['en','fr']){const alt=alternatePath(dutch,target);assert.ok(getter(target).some(s=>href(target,key,s.slug)===alt),`${target}:${alt}`);assert.equal(alternatePath(alt,'nl'),dutch)}}}});
test('Legacy advice URLs redirect to French or Dutch articles',()=>{for(const a of getAdvice('nl')){assert.equal(destination(bulexMiddleware(request(`/fr/blog/${a.legacy}`))),href('fr','blog',adviceAlternate(a.legacy,'fr')));assert.equal(destination(bulexMiddleware(request(`/nl/blog/${a.legacy}`))),href('nl','blog',a.slug))}});
test('All existing city slugs retain EN/NL identity',()=>{for(const city of getCities('nl'))assert.equal(alternatePath(href('nl','areas',city.slug),'en'),href('en','areas',city.slug))});
test('Public requests rewrite while internal route is inaccessible',()=>{assert.equal(destination(bulexMiddleware(request('/en/contact'))),'/bulex/en/contact');assert.equal(bulexMiddleware(request('/bulex/en/contact')).status,404);assert.equal(bulexMiddleware(request('/api/mail')).headers.get('x-middleware-next'),'1');assert.equal(bulexMiddleware(request('/bulex/hero.webp')).headers.get('x-middleware-next'),'1')});
function validData(){const data=new FormData();Object.entries({formType:'bulex',locale:'en',nom:'Test Visitor',email:'visitor@example.test',telephone:'+32000000000',adresse:'Test address',service:'Boiler repair',message:'Test enquiry for automated validation only.',consent:'true',requestType:'booking'}).forEach(([k,v])=>data.set(k,v));return data}
test('Bulex enquiries validate required data and consent on server',()=>{assert.ok('body'in validateBulexRequest(validData()));for(const key of ['nom','email','telephone','adresse','message','service','consent','locale']){const data=validData();data.set(key,'');assert.ok('error'in validateBulexRequest(data),key)}});
test('Confirmations are localized and contain only the new brand',()=>{for(const l of ['en','nl']){const mail=bulexConfirmation(l,'Test','Example');assert.match(mail.subject,/Bulex Plombier/);assert.doesNotMatch(mail.text,/Vaillant/);assert.match(mail.text,l==='en'?/not yet confirmed/:/nog niet bevestigd/)}});
// Stub only external SMTP; exercise the real route, validation, attachment handling and two mail calls.
const smtp=require('../lib/mail/smtp-config.ts');const actualGetSmtpConfig=smtp.getSmtpConfig;smtp.getSmtpConfig=()=>({mailFrom:'team@example.test',mailTo:'admin@example.test'});
const transport=require('../lib/mail/sendViaSmtp.ts');const actualSendViaSmtp=transport.sendViaSmtp;const sent=[];transport.sendViaSmtp=async(_,mail)=>{sent.push(mail)};
const {POST}=require('../app/api/mail/route.ts');
const {resetMailLimits}=require('../lib/mail/protection.ts');test.beforeEach(()=>resetMailLimits());
test('Real mail route sends enquiry and localized confirmation through existing transport',async()=>{sent.length=0;const data=validData();data.append('attachments',new File([Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZusAAAAASUVORK5CYII=','base64')],'photo.png',{type:'image/png'}));const result=await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}));assert.equal(result.status,200);assert.equal(sent.length,2);assert.match(sent[0].subject,/Bulex Booking EN/);assert.equal(sent[0].attachments.length,1);assert.equal(sent[1].to,'visitor@example.test');assert.match(sent[1].text,/Your appointment is not yet confirmed/)});
test('Contact and booking confirmations go to the submitted requester in both languages',async()=>{
 for(const locale of ['en','nl'])for(const requestType of ['contact','booking']){
  resetMailLimits();sent.length=0;const data=validData();data.set('locale',locale);data.set('requestType',requestType);data.set('email',`${locale}-${requestType}@example.test`);
  const response=await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}));
  assert.equal(response.status,200);assert.equal((await response.json()).confirmationSent,true);assert.equal(sent.length,2);
  assert.equal(sent[1].to,`${locale}-${requestType}@example.test`);assert.equal(sent[1].replyTo,'team@example.test');
  assert.match(sent[1].text,/Test enquiry for automated validation only/);assert.match(sent[1].subject,locale==='nl'?/Uw aanvraag is ontvangen/:/Your request has been received/);
 }
});
test('An autofilled Bulex honeypot cannot claim delivery and has a traceable rejection',async()=>{
 sent.length=0;const data=validData();data.set('company_fax','Autofilled company');
 const response=await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}));const result=await response.json();
 assert.equal(response.status,422);assert.equal(result.code,'FORM_VERIFICATION_FAILED');assert.ok(result.requestId);assert.notEqual(result.ok,true);assert.equal(sent.length,0);
});
test('Honeypot and invalid inputs never send email',async()=>{sent.length=0;const data=validData();data.set('website','spam');const rejected=await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}));assert.equal(rejected.status,422);assert.equal((await rejected.json()).code,'FORM_VERIFICATION_FAILED');assert.equal(sent.length,0);data.set('website','');data.delete('consent');assert.equal((await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}))).status,400);assert.equal(sent.length,0)});
test('Disallowed attachments are rejected before transport',async()=>{sent.length=0;const data=validData();data.append('attachments',new File(['test'],'run.exe',{type:'application/octet-stream'}));assert.equal((await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}))).status,400);assert.equal(sent.length,0)});
test('Existing NL contact form remains supported',async()=>{sent.length=0;const data=validData();data.set('formType','contact');data.set('locale','nl');assert.equal((await POST(new Request('http://localhost/api/mail',{method:'POST',body:data}))).status,200);assert.equal(sent.length,2);assert.match(sent[0].subject,/Contact NL/)});
test('Bulex is the only public brand with NL, EN and FR public locales',()=>{const {middleware}=require('../middleware.ts');assert.equal(destination(middleware(request('/'))),'/bulex/nl');assert.equal(destination(middleware(request('/nl/contact'))),'/contact');assert.equal(destination(middleware(request('/fr/contact'))),'/bulex/fr/contact')});
test('Legacy AI-discovery document is replaced only in Bulex mode',()=>{assert.equal(destination(bulexMiddleware(request('/llms.txt'))),'/bulex-meta')});
test('SMTP envelope always uses Bulex display name',async()=>{const nodemailer=require('nodemailer');const original=nodemailer.createTransport;const envelopes=[];nodemailer.createTransport=()=>({sendMail:async mail=>{envelopes.push(mail);return {accepted:mail.to.split(", ")}}});try{const cfg={mailFrom:'team@example.test',mailTo:'admin@example.test'};await actualSendViaSmtp(cfg,{senderName:'Bulex Plombier',subject:'Test',text:'Test'});await actualSendViaSmtp(cfg,{subject:'Test',text:'Test'});assert.equal(envelopes[0].from.name,'Bulex Plombier');assert.equal(envelopes[1].from.name,'Bulex Plombier');}finally{nodemailer.createTransport=original}});
test('Every migrated page renders without old branding or invalid internal links',async()=>{const {renderToStaticMarkup}=require('react-dom/server');const Page=require('../app/bulex/[locale]/[[...path]]/page.tsx').default;const {pageSegments}=require('../config/bulex/routes.ts');let count=0;for(const locale of ['nl','en']){const paths=Object.keys(pageSegments).map(key=>href(locale,key));paths.push(...getServices(locale).map(s=>href(locale,'services',s.slug)),...getSolutions(locale).map(s=>href(locale,'solutions',s.slug)),...getAdvice(locale).map(s=>href(locale,'blog',s.slug)),...getCities('nl').map(c=>href(locale,'areas',c.slug)));for(const url of paths){const segments=parsePublicPath(url).segments;const element=await Page({params:Promise.resolve({locale,path:segments})});const html=renderToStaticMarkup(element);assert.ok(html.includes('id="main-content"'),url);assert.doesNotMatch(html,/vaillant|href="#"|\/fr\//i,url); for(const match of html.matchAll(/<a[^>]+href="(\/[^" ]*)"/g)){ const link=match[1].split('#')[0];const {locale:targetLocale,segments:target}=parsePublicPath(link); const key=require('../config/bulex/routes.ts').pageKey(targetLocale,target[0]);assert.ok(key,link);if(target[1]){const records=key==='services'?getServices(targetLocale):key==='solutions'?getSolutions(targetLocale):key==='blog'?getAdvice(targetLocale):key==='areas'?getCities('nl'):[];assert.ok(records.some(record=>record.slug===target[1]),link);}}assert.match(html,/<h1[ >]/,url);count++;}}assert.ok(count>150,`Rendered ${count} routes`)});

test('Restored local content keeps all Brussels profiles and model references are sourced',()=>{
 const translations=require('../config/bulex/geo-en.json');
 const {products}=require('../config/bulex/products.ts');
 const communes=fs.readdirSync(path.join(process.cwd(),'data/communes')).filter(f=>f.endsWith('.json'));
 for(const file of communes){const key=file.replace('.json','');assert.ok(translations[key]?.profile,key);assert.equal(translations[key].issues.length,4,key)}
 for(const product of products){assert.match(product.source,/^https:\/\/www\.bulex\.be\//);assert.ok(product.en&&product.nl)}
});
test('Local and product content actually appears in both public languages',async()=>{
 const {renderToStaticMarkup}=require('react-dom/server');
 const Page=require('../app/bulex/[locale]/[[...path]]/page.tsx').default;
 for(const locale of ['en','nl']){
  const local=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'areas','anderlecht')).segments})}));
  assert.match(local,/1070/);assert.match(local,/Parc Astrid/);
  assert.match(local,locale==='en'?/Terraced workers/:/Arbeiderswoningen/);
  assert.doesNotMatch(local,/within 30 minutes|binnen 30 minuten|Vaillant/i);
  const solution=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'solutions',getSolutions(locale)[0].slug)).segments})}));
  assert.match(solution,/ThemaFast Condens/);assert.match(solution,/0010043888/);
  const repair=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'services',getServices(locale)[0].slug)).segments})}));
  assert.match(repair,/F 28/);assert.match(repair,/codes-d-erreur/);
 }
});

test('Consent parsing expires choices and rejects malformed or future records',()=>{
 const {parseConsent,CONSENT_MAX_AGE,CONSENT_VERSION}=require('../config/bulex/consent.ts');
 const now=2000000000000,choice={version:CONSENT_VERSION,necessary:true,analytics:false,marketing:false,updatedAt:now};
 assert.ok(parseConsent(JSON.stringify(choice),now));
 assert.equal(parseConsent(JSON.stringify({...choice,updatedAt:now-CONSENT_MAX_AGE}),now),null);
 assert.equal(parseConsent(JSON.stringify({...choice,updatedAt:now+1}),now),null);
 assert.equal(parseConsent('invalid',now),null);
 assert.equal(parseConsent(JSON.stringify({...choice,version:0}),now),null);
});
test('Main pages have unique metadata and translated editorial sections',async()=>{
 const {generateMetadata}=require('../app/bulex/[locale]/[[...path]]/page.tsx');
 const {pageSegments}=require('../config/bulex/routes.ts'),editorial=require('../config/bulex/editorial.json');
 for(const locale of ['en','nl']){
  const descriptions=[];
  for(const key of Object.keys(pageSegments)){
   const metadata=await generateMetadata({params:Promise.resolve({locale,path:parsePublicPath(href(locale,key)).segments})});
   assert.ok(metadata.description.length>60,key);descriptions.push(metadata.description);
   if(require('../config/bulex/indexability.ts').isIndexablePageKey(key)){
    assert.equal(metadata.alternates.languages['x-default'],href('nl',key));
   }
  }
  assert.equal(new Set(descriptions).size,descriptions.length);
  for(const topic of ['services','solutions','areas','about','contact','booking','blog',...Array.from({length:8},(_,i)=>'service-'+i),...Array.from({length:3},(_,i)=>'solution-'+i)]){
   assert.ok(editorial[topic][locale].length>=2,topic);
  }
 }
});
test('All policy routes render linked localized content without invented company details',async()=>{
 const {renderToStaticMarkup}=require('react-dom/server'),Page=require('../app/bulex/[locale]/[[...path]]/page.tsx').default;
 for(const locale of ['en','nl'])for(const key of ['privacy','cookies','terms','legal','consumer','accessibility']){
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,key)).segments})}));
  assert.match(html,/bx-legal/);assert.match(html,/bx-cookie-dialog/);
  assert.doesNotMatch(html,/Cookiebot|googletagmanager\.com|application\/ld\+json[^]*FAQPage/);
 }
});
test('Conversion events delegate consent handling to Google Consent Mode v2 via gtag',()=>{
 const originalWindow=global.window,calls=[];
 const {trackFormSubmitConversion,trackWhatsAppClickConversion,FORM_SUBMIT_SEND_TO,WHATSAPP_CLICK_SEND_TO}=require('../lib/gtagConversions.ts');
 global.window={};
 try{
  trackFormSubmitConversion();assert.equal(calls.length,0);
  global.window={gtag:(...args)=>calls.push(args)};
  trackFormSubmitConversion();
  trackWhatsAppClickConversion();
  assert.deepEqual(calls,[
   ['event','conversion',{send_to:FORM_SUBMIT_SEND_TO}],
   ['event','conversion',{send_to:WHATSAPP_CLICK_SEND_TO}],
  ]);
 }finally{global.window=originalWindow}
});
test('Customer reviews display all 30 published entries and keep an honest empty state when overridden',()=>{
 const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
 const Testimonials=require('../components/bulex/Testimonials.tsx').default;
 const ReviewsHub=require('../components/bulex/ReviewsHub.tsx').default;
 const {reviews}=require('../config/bulex/content.ts');
 const {getReviewSummary,getReviewsForItem}=require('../config/bulex/reviews.ts');
 assert.equal(reviews.length,30);
 const summary=getReviewSummary(reviews);
 assert.equal(summary.count,30);
 assert.equal(summary.average,4.6);
 for(const r of reviews){assert.doesNotMatch(r.name,/@/);assert.ok(r.subject&&r.body&&r.date&&r.text.nl&&r.text.en&&r.text.fr);}
 const empty=renderToStaticMarkup(React.createElement(Testimonials,{locale:'en',items:[]}));
 assert.equal((empty.match(/class="bx-testimonial-card"/g)||[]).length,0);
 assert.doesNotMatch(empty,/google-avis\.png|Verified customer|Thomas V\./);assert.match(empty,/No customer reviews/);
 assert.match(empty,/https:\/\/g\.page\/r\/CQfulwtj3e7uEBI\/review/);
 assert.match(empty,/maps\?cid=17216941842949991943/);
 assert.match(empty,/\/bulex\/google-g\.png/);
 assert.doesNotMatch(empty,/bx-google-review-rating/);
 const populated=renderToStaticMarkup(React.createElement(Testimonials,{locale:'en',googleReviewUrl:'https://g.page/r/test/review'}));
 assert.equal((populated.match(/class="bx-testimonial-card"/g)||[]).length,30);
 assert.ok(populated.indexOf('bx-review-dots') < populated.indexOf('bx-google-review-bar'));
 assert.match(populated,/30 reviews shown on this site/);
 assert.doesNotMatch(populated,/bx-google-review-rating/);
 assert.match(populated,/4\.6 \/ 5/);
 assert.match(populated,/https:\/\/g\.page\/r\/test\/review/);
 const sourced=renderToStaticMarkup(React.createElement(Testimonials,{locale:'en',items:[{...reviews[0],rating:4,sourceUrl:'https://example.test/review'}]}));
 assert.match(sourced,/4\.0\/5/);
 assert.match(sourced,/Based on 1 review shown on this site/);
 for(const locale of ['nl','en','fr']){
  const hub=renderToStaticMarkup(React.createElement(ReviewsHub,{locale}));
  assert.equal((hub.match(/class="bx-review-card-full"/g)||[]).length,30,locale);
 }
 assert.equal(getReviewsForItem('services','bulex-herstelling-belgie').length,5);
 assert.equal(getReviewsForItem('services','reparation-bulex-belgique').length,5);
 assert.equal(getReviewsForItem('solutions','warmtepompen').length,5);
});

test('SMTP configuration uses the sending mailbox and ignores retired forwarding overrides',()=>{
 const keys=['SMTP_HOST','SMTP_USER','SMTP_PASS','SMTP_PORT','SMTP_SECURE','MAIL_FROM','MAIL_TO','ADMIN_EMAIL','NEXT_PUBLIC_SUPPORT_EMAIL'];
 const saved=Object.fromEntries(keys.map(k=>[k,process.env[k]]));
 try{
  keys.forEach(k=>delete process.env[k]);
  Object.assign(process.env,{SMTP_HOST:'smtp.example.test',SMTP_USER:'login@example.test',SMTP_PASS:'test-secret',NEXT_PUBLIC_SUPPORT_EMAIL:'contact@example.test'});
  let cfg=actualGetSmtpConfig();
  assert.equal(cfg.mailFrom,'contact@example.test');assert.equal(cfg.mailTo,undefined);
  assert.equal(cfg.port,587);assert.equal(cfg.secure,false);
  Object.assign(process.env,{MAIL_FROM:'sender@example.test',MAIL_TO:'office@example.test',SMTP_PORT:'465'});
  cfg=actualGetSmtpConfig();assert.equal(cfg.mailFrom,'sender@example.test');assert.equal(cfg.mailTo,undefined);assert.equal(cfg.secure,true);
  process.env.SMTP_PORT='587invalid';assert.equal(actualGetSmtpConfig(),null);
  process.env.SMTP_PORT='70000';assert.equal(actualGetSmtpConfig(),null);
  delete process.env.SMTP_PASS;assert.equal(actualGetSmtpConfig(),null);
 }finally{for(const k of keys){if(saved[k]===undefined)delete process.env[k];else process.env[k]=saved[k]}}
});
test('Application mode replaces the separate launch flag',()=>{
 const {resolveAppMode}=require('../config/bulex/brand.ts');
 assert.equal(resolveAppMode('production','development'),'production');
 assert.equal(resolveAppMode('development','production'),'development');
 assert.equal(resolveAppMode(undefined,'production'),'production');
 assert.equal(resolveAppMode(undefined,'development'),'development');
});
test('Public contact numbers use env values without hardcoded fallbacks',()=>{
 const phone=require('../config/public-phone.ts'),React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
 const Widget=require('../components/WhatsAppWidget.tsx').default;
 const savedPhone=process.env.NEXT_PUBLIC_PHONE_NUMBER,savedWhatsApp=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
 try{
  delete process.env.NEXT_PUBLIC_PHONE_NUMBER;delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  assert.equal(phone.getPublicPhoneTelHref(),'');assert.equal(phone.getWhatsAppE164Digits(),'');assert.equal(renderToStaticMarkup(React.createElement(Widget,{})),'');
  process.env.NEXT_PUBLIC_PHONE_NUMBER='02 123 45 67';process.env.NEXT_PUBLIC_WHATSAPP_NUMBER='0032 470 12 34 56';
  assert.equal(phone.getPublicPhoneTelHref(),'tel:+3221234567');assert.equal(phone.getWhatsAppE164Digits(),'32470123456');
  const html=renderToStaticMarkup(React.createElement(Widget,{locale:'en'}));
  assert.match(html,/https:\/\/wa.me\/32470123456/);assert.match(html,/Do you need help/);assert.doesNotMatch(html,/vaillant/i);
  assert.match(renderToStaticMarkup(React.createElement(Widget,{locale:'nl'})),/Kunnen we u helpen/);
 }finally{if(savedPhone===undefined)delete process.env.NEXT_PUBLIC_PHONE_NUMBER;else process.env.NEXT_PUBLIC_PHONE_NUMBER=savedPhone;if(savedWhatsApp===undefined)delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;else process.env.NEXT_PUBLIC_WHATSAPP_NUMBER=savedWhatsApp}
});
test('Six blog posts are live and six release weekly with future routes excluded',async()=>{
 const {blogPosts,getPublishedBlogPosts,getScheduledBlogPosts}=require('../config/bulex/blog.ts');
 const now=new Date('2026-11-15T12:00:00Z');
 assert.equal(blogPosts.length,12);assert.equal(getPublishedBlogPosts(now).length,6);
 const scheduled=getScheduledBlogPosts(now);assert.equal(scheduled.length,6);
 for(let i=1;i<scheduled.length;i++)assert.equal(Date.parse(scheduled[i].publishAt)-Date.parse(scheduled[i-1].publishAt),7*86400000);
 for(const post of scheduled){
  const before=new Date(Date.parse(post.publishAt)-1),at=new Date(post.publishAt);
  for(const locale of ['en','nl']){
   assert.ok(!getAdvice(locale,before).some(p=>p.slug===post.slug[locale]),post.id);
   assert.ok(getAdvice(locale,at).some(p=>p.slug===post.slug[locale]),post.id);
   assert.equal(alternatePath(href('en','blog',post.slug.en),locale),href(locale,'blog',post.slug[locale]));
  }
 }
 const {generateMetadata}=require('../app/bulex/[locale]/[[...path]]/page.tsx');
 const next=getScheduledBlogPosts()[0];if(next){const future=await generateMetadata({params:Promise.resolve({locale:'en',path:['advice',next.slug.en]})});
 assert.equal(future.robots.index,false);assert.match(future.title,/404/);}
});
test('All twelve posts contain translated original sections and valid local/service relationships',()=>{
 const {blogPosts}=require('../config/bulex/blog.ts');
 for(const p of blogPosts){assert.ok(getCities('nl').some(c=>c.slug===p.area),p.area);assert.ok(getServices('en')[p.service]);
  for(const locale of ['en','nl']){assert.ok(p.answer[locale].length>150);assert.ok(p.sections.length>=3);assert.ok(p.sections.every(s=>s.heading[locale]&&s.body[locale].length>180));assert.ok(p.takeaways[locale].length>=3)}
  assert.ok(p.sources.every(s=>s.startsWith('https://www.bulex.be/')));
 }
});
test('Dutch logo appears only in Dutch pages and new header blog link is present',async()=>{
 const {renderToStaticMarkup}=require('react-dom/server'),Page=require('../app/bulex/[locale]/[[...path]]/page.tsx').default;
 const saved=process.env.NEXT_PUBLIC_PHONE_NUMBER;process.env.NEXT_PUBLIC_PHONE_NUMBER='0467802090';
 try{for(const locale of ['en','nl']){
  const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:[]})}));
  if(locale==='nl')assert.match(html,/loodgieter-logo/);else assert.doesNotMatch(html,/loodgieter-logo/);
  assert.match(html,/flanders.webp/);assert.ok(html.includes(href(locale,'blog')));assert.match(html,/bx-mobile-call-bar/);
 }}finally{if(saved===undefined)delete process.env.NEXT_PUBLIC_PHONE_NUMBER;else process.env.NEXT_PUBLIC_PHONE_NUMBER=saved}
});

 test('Footer links go to localized public subpages without home anchors or localhost origins',()=>{
 const {renderToStaticMarkup}=require('react-dom/server');const {Footer}=require('../components/bulex/Shared.tsx');
 for(const locale of ['en','nl']){const html=renderToStaticMarkup(Footer({locale}));assert.doesNotMatch(html,/href="[^" ]*(?:localhost|127\.0\.0\.1|#)/);assert.ok(html.includes(`href="${href(locale,'reviews')}"`));assert.ok(html.includes(`href="${href(locale,'contact')}"`));for(const service of getServices(locale))assert.ok(html.includes(`href="${href(locale,'services',service.slug)}"`));}
});
 test('Each published sitemap entry has reciprocal EN/NL and fallback alternates',async()=>{
 const brand=require('../config/bulex/brand.ts');const previous=brand.bulexIndexable;brand.bulexIndexable=true;
 try{const entries=await require('../config/bulex/sitemap.ts').default();const urls=new Map(entries.map(e=>[e.url,e]));for(const entry of entries){const langs=entry.alternates.languages;assert.ok(Object.values(langs).includes(entry.url));assert.equal(langs['x-default'],langs['nl-BE']);for(const target of Object.values(langs)){assert.ok(urls.has(target),target);assert.deepEqual(urls.get(target).alternates.languages,langs);}}}finally{brand.bulexIndexable=previous;}
});

test('Public origin follows the request domain, protocol and local port with validated proxy fallback',()=>{
 const {resolvePublicOrigin}=require('../config/bulex/origin.ts');
 for(const [headers,expected] of [
  [{host:'localhost:3012'},'http://localhost:3012'],
  [{host:'127.0.0.1:3012'},'http://127.0.0.1:3012'],
  [{host:'[::1]:3012'},'http://[::1]:3012'],
  [{host:'bulex.example'},'https://bulex.example'],
  [{host:'bulex.example','x-forwarded-proto':'https'},'https://bulex.example'],
  [{host:'bulex.example','x-forwarded-proto':'http'},'http://bulex.example'],
  [{host:'localhost:3000','x-forwarded-host':'bulex.example','x-forwarded-proto':'https'},'https://bulex.example'],
  [{host:'10.0.0.2:3000','x-forwarded-host':'www.bulex.example','x-forwarded-proto':'https'},'https://www.bulex.example'],
  [{host:'bulex.example','x-forwarded-host':'untrusted.example'},'https://bulex.example'],
  [{host:'localhost:3012','x-forwarded-host':'evil.example/path'},'http://localhost:3012'],
  [{host:'localhost:3012','x-forwarded-host':'one.example,two.example'},'http://localhost:3012'],
  [{host:'bulex.example','x-forwarded-proto':'javascript:'},'https://bulex.example'],
 ])assert.equal(resolvePublicOrigin(new Headers(headers),'http://localhost:3000'),expected,JSON.stringify(headers));
 assert.equal(resolvePublicOrigin(new Headers(), 'https://bulex.example/en?x=1'),'https://bulex.example');
 for(const host of ['bad.example/path','bad.example?query','user@bad.example','-bad.example','bad..example','bad.example:99999'])assert.throws(()=>resolvePublicOrigin(new Headers({host})));
 assert.throws(()=>resolvePublicOrigin(new Headers(),'javascript:alert(1)'));
});
test('Canonical, hreflang, social URLs, schema, sitemap, robots and llms use one detected origin',async()=>{
 const brand=require('../config/bulex/brand.ts'),previousIndexable=brand.bulexIndexable,previousHeaders=seoRequestHeaders;
 const {generateMetadata,default:Page}=require('../app/bulex/[locale]/[[...path]]/page.tsx');
 const {renderToStaticMarkup}=require('react-dom/server');
 brand.bulexIndexable=true;
 try{
  for(const domain of ['first.example','second.example']){
   seoRequestHeaders=new Headers({host:'localhost:3000','x-forwarded-host':domain,'x-forwarded-proto':'https'});
   const origin='https://'+domain,props={params:Promise.resolve({locale:'en',path:['advice','water-leak']})};
   const meta=await generateMetadata(props);assert.equal(meta.metadataBase.origin,origin);assert.equal(meta.alternates.canonical,'/en/advice/water-leak');assert.equal(meta.openGraph.url,'/en/advice/water-leak');assert.equal(meta.openGraph.type,'article');assert.equal(meta.openGraph.images[0].url,'/bulex/'+getAdvice('en').find(a=>a.slug==='water-leak').image+'.webp');
   const html=renderToStaticMarkup(await Page(props));assert.ok(html.includes(origin+'/en/advice/water-leak'));assert.doesNotMatch(html,/http:\/\/localhost:3000/);
   const sitemap=await require('../config/bulex/sitemap.ts').default();assert.ok(sitemap.every(entry=>entry.url.startsWith(origin+'/')));
   const robots=await require('../app/robots.ts').default();assert.equal(robots.sitemap,origin+'/sitemap.xml');
   const llms=await require('../app/bulex-meta/route.ts').GET();assert.ok((await llms.text()).includes(origin+'/en'));
  }
 }finally{brand.bulexIndexable=previousIndexable;seoRequestHeaders=previousHeaders;}
});

test('Attachment contents, extension and MIME must agree; unsafe names and missing types are refused',async()=>{
 const {validateAttachments}=require('../lib/mail/attachments.ts');
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZusAAAAASUVORK5CYII=','base64');
 const good=await validateAttachments([new File([png],'boiler photo.png',{type:'image/png'})]);assert.equal(good[0].filename,'boiler-photo.png');assert.deepEqual(good[0].content,png);
 const pdf=await validateAttachments([new File(['%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n'],'manual.pdf',{type:'application/pdf'})]);assert.equal(pdf[0].contentType,'application/pdf');
 for(const [data,name,type] of [['<script>alert(1)</script>','photo.png','image/png'],[png,'photo.jpg','image/jpeg'],[png,'photo.png',''],[png,'photo.svg','image/svg+xml'],[png,'shell.php.png','image/png'],[png,'../photo.png','image/png'],[png,'photo\r\nBcc-test.png','image/png'],['%PDF-1.7 no trailer','manual.pdf','application/pdf'],['','empty.png','image/png']])await assert.rejects(()=>validateAttachments([new File([data],name,{type})]),name);
 await assert.rejects(()=>validateAttachments(['https://example.test/remote.png']));
 await assert.rejects(()=>validateAttachments(Array.from({length:6},()=>new File([png],'photo.png',{type:'image/png'}))));
 await assert.rejects(()=>validateAttachments([new File([Buffer.alloc(5*1024*1024+1)],'photo.png',{type:'image/png'})]));
 const padded=Buffer.alloc(4*1024*1024);png.copy(padded);png.subarray(-12).copy(padded,padded.length-12);
 await assert.rejects(()=>validateAttachments(Array.from({length:3},()=>new File([padded],'photo.png',{type:'image/png'}))));
});
test('Cross-site, invalid fields, header injection and forged attachments never reach SMTP',async()=>{
 sent.length=0;
 const foreign=await POST(new Request('http://localhost/api/mail',{method:'POST',headers:{origin:'https://other.test'},body:validData()}));assert.equal(foreign.status,403);
 const duplicates=validData();duplicates.append('email','attacker@example.test');assert.equal((await POST(new Request('http://localhost/api/mail',{method:'POST',body:duplicates}))).status,400);
 const injected=validData();injected.set('nom','Name\r\nBcc: attacker@example.test');assert.equal((await POST(new Request('http://localhost/api/mail',{method:'POST',body:injected}))).status,400);
 const forged=validData();forged.append('attachments',new File(['executable content'],'photo.png',{type:'image/png'}));const result=await POST(new Request('http://localhost/api/mail',{method:'POST',body:forged}));assert.equal(result.status,400);assert.equal((await result.json()).code,'ATTACHMENT_INVALID');assert.equal(sent.length,0);
});
test('Request byte cap applies before form parsing, including a false Content-Length',async()=>{
 const {boundedFormData,MAIL_ATTACHMENT_LIMITS}= {...require('../lib/mail/protection.ts'),...require('../lib/mail/smtp-config.ts')};
 const oversized=new Request('http://localhost/api/mail',{method:'POST',headers:{'content-type':'multipart/form-data; boundary=test','content-length':String(MAIL_ATTACHMENT_LIMITS.maxRequestBytes+1)},body:'small'});
 await assert.rejects(()=>boundedFormData(oversized),{name:'Error'});
 const streamed=new Request('http://localhost/api/mail',{method:'POST',headers:{'content-type':'multipart/form-data; boundary=test','content-length':'1'},body:Buffer.alloc(MAIL_ATTACHMENT_LIMITS.maxRequestBytes+1)});
 await assert.rejects(()=>boundedFormData(streamed));
});
test('Mail throttles expire and repeated confirmation requests stop before another SMTP send',async()=>{
 const {consumeMailLimit}=require('../lib/mail/protection.ts');assert.equal(consumeMailLimit('test',1,100,1000),true);assert.equal(consumeMailLimit('test',1,100,1050),false);assert.equal(consumeMailLimit('test',1,100,1100),true);
 sent.length=0;for(let i=0;i<3;i++)assert.equal((await POST(new Request('http://localhost/api/mail',{method:'POST',body:validData()}))).status,200);
 const result=await POST(new Request('http://localhost/api/mail',{method:'POST',body:validData()}));assert.equal(result.status,429);assert.equal(sent.length,6);assert.ok(result.headers.has('retry-after'));
});
test('Admin failure is not success; a confirmation failure reports partial success without resending the lead',async()=>{
 const original=transport.sendViaSmtp,originalLog=console.error,logs=[];console.error=(...args)=>logs.push(args);
 try{
  transport.sendViaSmtp=async()=>{throw Object.assign(new Error('secret visitor@example.test SMTP_PASS=private'),{code:'EAUTH',responseCode:535})};
  let response=await POST(new Request('http://localhost/api/mail',{method:'POST',body:validData()}));assert.equal(response.status,502);assert.doesNotMatch(JSON.stringify(logs),/visitor@example|SMTP_PASS|private/);assert.match(JSON.stringify(logs),/EAUTH/);
  resetMailLimits();let calls=0;transport.sendViaSmtp=async()=>{if(++calls===2)throw Object.assign(new Error('secret'),{code:'ERECIPIENT'})};
  response=await POST(new Request('http://localhost/api/mail',{method:'POST',body:validData()}));const body=await response.json();assert.equal(response.status,200);assert.equal(body.confirmationSent,false);assert.ok(body.requestId);assert.equal(calls,2);
 }finally{transport.sendViaSmtp=original;console.error=originalLog;}
});
test('SMTP sends to its mailbox only, leaves forwarding to the provider and verifies acceptance',async()=>{
 const nodemailer=require('nodemailer'),original=nodemailer.createTransport;let settings,envelope;
 const cfg={host:'smtp.example.test',port:587,secure:false,user:'sender@example.test',pass:'not-a-real-password',mailFrom:'sender@example.test',mailTo:'admin@example.test'};
 nodemailer.createTransport=(options)=>{settings=options;return {sendMail:async mail=>{envelope=mail;return{accepted:['sender@example.test']}}}};
 try{
  await actualSendViaSmtp(cfg,{subject:'Test',text:'Test'});assert.equal(settings.requireTLS,true);assert.equal(settings.tls.rejectUnauthorized,true);assert.equal(settings.disableFileAccess,true);assert.equal(settings.disableUrlAccess,true);assert.equal(envelope.to,cfg.mailFrom);assert.equal(envelope.cc,undefined);assert.equal(envelope.bcc,undefined);assert.equal(envelope.disableFileAccess,true);
  await assert.rejects(()=>actualSendViaSmtp(cfg,{to:'second@example.test',subject:'Test',text:'Test'}),{code:'ERECIPIENT'});
  await assert.rejects(()=>actualSendViaSmtp(cfg,{subject:'Test',text:'Test',replyTo:'visitor@example.test\r\nBcc: bad@example.test'}),{code:'EADDRESS'});
 }finally{nodemailer.createTransport=original;}
});

test('Slow submissions abort at their deadline without claiming delivery or automatically retrying',async()=>{
 const {submitEnquiry,EnquiryTimeoutError}=require('../lib/mail/submit-request.ts');let calls=0;
 const slowFetch=async(url,options)=>{calls++;return new Promise((resolve,reject)=>{options.signal.addEventListener('abort',()=>reject(new Error('aborted')),{once:true})})};
 await assert.rejects(()=>submitEnquiry(validData(),{timeoutMs:10,fetchImpl:slowFetch}),EnquiryTimeoutError);assert.equal(calls,1);
 const result=await submitEnquiry(validData(),{timeoutMs:100,fetchImpl:async()=>Response.json({ok:true,confirmationSent:false})});assert.equal(result.result.ok,true);assert.equal(result.result.confirmationSent,false);
});
test('Hostinger mail logs are single-line JSON and include diagnostic stages without personal data',()=>{
 const {logMailEvent}=require('../lib/mail/protection.ts');const original=console.error,lines=[];console.error=line=>lines.push(line);
 try{logMailEvent('ERROR','test-request','enquiry',Object.assign(new Error('secret visitor@example.test'),{code:'ETIMEDOUT',responseCode:421}));assert.equal(lines.length,1);const entry=JSON.parse(lines[0]);assert.ok(Date.parse(entry.timestamp));assert.equal(entry.level,'ERROR');assert.match(entry.message,/enquiry request=test-request code=ETIMEDOUT responseCode=421/);assert.doesNotMatch(lines[0],/secret|visitor@example/);}finally{console.error=original;}
});

 test('Google Ads loads once with Consent Mode v2 denied by default and updates consent on grant/withdrawal',()=>{
 const previous={window:global.window,document:global.document,localStorage:global.localStorage};
 const {CONSENT_KEY,CONSENT_VERSION,denyMarketingForSession}=require('../config/bulex/consent.ts');const {syncGoogleTag}=require('../lib/google-tag.ts');
 let saved=null;const scripts=[];
 global.window={};global.localStorage={getItem:key=>key===CONSENT_KEY?saved:null};
 global.document={getElementById:id=>scripts.find(script=>script.id===id),createElement:()=>({}),head:{appendChild:script=>scripts.push(script)}};
 try{
  syncGoogleTag();
  assert.equal(scripts.length,1);assert.equal(scripts[0].src,'https://www.googletagmanager.com/gtag/js?id=AW-11417443258');
  let calls=global.window.dataLayer.map(args=>Array.from(args));
  assert.deepEqual(calls[0],['consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500}]);
  assert.deepEqual(calls[1],['set','ads_data_redaction',true]);
  assert.equal(calls.filter(args=>args[0]==='js').length,1);
  const configCalls=calls.filter(args=>args[0]==='config');
  assert.deepEqual(configCalls,[['config','AW-11417443258'],['config','AW-11417443258/sMZZCOKQqpscELq3ocQq',{phone_conversion_number:'+32467802090'}]]);
  assert.ok(calls.findIndex(args=>args[0]==='config')>calls.findIndex(args=>args[0]==='js'));
  assert.equal(calls.filter(args=>args[0]==='consent'&&args[1]==='update').length,0);
  saved=JSON.stringify({version:CONSENT_VERSION,necessary:true,analytics:false,marketing:true,updatedAt:Date.now()});syncGoogleTag();syncGoogleTag();
  assert.equal(scripts.length,1);
  assert.equal(global.window.dataLayer.at(-1)[2].ad_storage,'granted');
  assert.equal(global.window.dataLayer.at(-1)[2].ad_user_data,'granted');
  assert.equal(global.window.dataLayer.at(-1)[2].ad_personalization,'granted');
  saved=JSON.stringify({version:CONSENT_VERSION,necessary:true,analytics:false,marketing:false,updatedAt:Date.now()});syncGoogleTag();assert.equal(global.window.dataLayer.at(-1)[2].ad_storage,'denied');
  assert.equal(global.window.dataLayer.filter(args=>args[0]==='config').length,2);
  saved=JSON.stringify({version:CONSENT_VERSION,necessary:true,analytics:false,marketing:true,updatedAt:Date.now()});denyMarketingForSession(true);syncGoogleTag();assert.equal(global.window.dataLayer.at(-1)[2].ad_storage,'denied');
 }finally{denyMarketingForSession(false);global.window=previous.window;global.document=previous.document;global.localStorage=previous.localStorage;}
});

test('SEO sitemap indexes only the 19 profiled Brussels areas across NL/EN/FR and robots allows public images',async()=>{
 const brand=require('../config/bulex/brand.ts'),previous=brand.bulexIndexable;brand.bulexIndexable=true;
 const {isIndexableArea}=require('../config/bulex/indexability.ts');
 try{
  const entries=await require('../config/bulex/sitemap.ts').default();
  assert.equal(new Set(entries.map(e=>e.url)).size,entries.length);
  for(const city of getCities('nl'))for(const locale of ['nl','en','fr']){
   const included=entries.some(e=>new URL(e.url).pathname===href(locale,'areas',city.slug));
   assert.equal(included,isIndexableArea(city.slug),`${locale}:${city.slug}`);
   const meta=await require('../app/bulex/[locale]/[[...path]]/page.tsx').generateMetadata({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'areas',city.slug)).segments})});
   assert.equal(meta.robots.index,included,`${locale}:${city.slug}`);
  }
  assert.equal(entries.filter(e=>new URL(e.url).pathname.startsWith('/loodgieter/')).length,19);
  assert.equal(entries.filter(e=>new URL(e.url).pathname.startsWith('/fr/plombier/')).length,19);
  assert.equal(entries.filter(e=>new URL(e.url).pathname.startsWith('/en/service-areas/')).length,19);
  assert.ok(entries.every(e=>!('changeFrequency'in e)&&(!e.lastModified||new Date(e.lastModified)<=new Date())));
  const robots=await require('../app/robots.ts').default();assert.ok(!robots.rules.disallow.includes('/bulex/'));assert.ok(robots.rules.disallow.includes('/bulex/fr'));
 }finally{brand.bulexIndexable=previous}
});

test('Markdown reviews parser loads real sourced reviews and ignores comments or unsourced entries',()=>{
 const {parseReviewsMarkdown,loadMarkdownReviews}=require('../lib/bulex-reviews.ts');
 assert.equal(loadMarkdownReviews().length,0);
 const sample=`
<!--
## Commented Example
rating: 5
source: https://g.page/r/example
nl: Should be ignored
-->
## Real Customer
rating: 5
source: https://g.page/r/real-review
verified: true
nl: Top service voor onze Bulex ketel.
fr: Excellent service pour notre chaudière Bulex.
en: Great service for our Bulex boiler.

## Unsourced Entry
rating: 5
text: Must be skipped because no https source.

## Unrated Entry
source: https://g.page/r/unrated-review
text: Must be skipped because no rating was supplied.
`;
 const parsed=parseReviewsMarkdown(sample);
 assert.equal(parsed.length,1);
 assert.equal(parsed[0].name,'Real Customer');
 assert.equal(parsed[0].rating,5);
 assert.equal(parsed[0].verified,true);
 assert.match(parsed[0].text.fr,/chaudière Bulex/);
});

test('Public email links opt out of Cloudflare rewriting and escape configured text',()=>{
 const React=require('react'),{renderToStaticMarkup}=require('react-dom/server'),EmailLink=require('../components/bulex/EmailLink.tsx').default;
 const html=renderToStaticMarkup(React.createElement(EmailLink,{email:'contact@example.test'}));
 assert.match(html,/<!--email_off--><a href="mailto:contact@example.test">contact@example.test<\/a><!--\/email_off-->/);
 const escaped=renderToStaticMarkup(React.createElement(EmailLink,{email:'"<script>&@example.test'}));
 assert.doesNotMatch(escaped,/<script>/);assert.match(escaped,/&quot;&lt;script&gt;&amp;/);
});

test('Contact and booking forms expose no off-screen text field for browser autofill',()=>{
 const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
 const EnquiryForm=require('../components/bulex/EnquiryForm.tsx').default;
 for(const locale of ['en','nl'])for(const booking of [false,true]){
  const html=renderToStaticMarkup(React.createElement(EnquiryForm,{locale,booking}));
  assert.doesNotMatch(html,/name="(?:company_fax|website)"|Leave this field blank/);
  for(const name of ['nom','email','telephone','adresse','service','message','consent'])assert.ok(html.includes(`name="${name}"`),`${locale}/${booking}: ${name}`);
  assert.match(html,/autoComplete="email"/);
 }
});

test('Sitemap XML keeps language alternates and escapes URL attributes with a readable stylesheet',async()=>{
 const {sitemapXml}=require('../lib/sitemap-xml.ts');
 const xml=sitemapXml([{url:'https://example.test/a?x=1&y=2',alternates:{languages:{'nl-BE':'https://example.test/a?x=1&y=2'}},lastModified:new Date('2026-11-15T00:00:00Z')}]);
 assert.match(xml,/<\?xml-stylesheet type="text\/xsl" href="\/sitemap.xsl"\?>/);
 assert.match(xml,/x=1&amp;y=2/);assert.match(xml,/hreflang="nl-BE"/);assert.match(xml,/<lastmod>2026-11-15T00:00:00.000Z<\/lastmod>/);
 assert.equal(bulexMiddleware(request('/sitemap')).headers.get('x-middleware-next'),'1');
});

test('Every full or legacy article has a distinct local generated image and matching EN/NL asset',()=>{
 const {blogPosts}=require('../config/bulex/blog.ts');
 const posts=blogPosts.map(p=>p.image);
 for(const locale of ['en','nl']){
  const all=[...posts,...getAdvice(locale).filter(a=>!a.blogPost).map(a=>a.image)];
  assert.equal(new Set(all).size,all.length,locale);
  for(const image of all)assert.ok(fs.existsSync(path.join(process.cwd(),'public/bulex',image+'.webp')),image);
 }
 for(const post of blogPosts)assert.ok(post.imageAlt.en&&post.imageAlt.nl);
 for(const article of getAdvice('nl'))assert.equal(getAdvice('en').find(a=>a.legacy===article.legacy).image,article.image);
});

test('Consent cookie preserves the choice when localStorage is blocked, with safe memory fallback',()=>{
 const previous={window:global.window,document:global.document,location:global.location,localStorage:global.localStorage};
 const {CONSENT_KEY,persistConsentChoice,readConsentChoice,hasMarketingConsent}=require('../config/bulex/consent.ts');
 let cookie='',stored=null;
 global.window={};global.location={protocol:'https:'};global.localStorage={getItem:()=>{throw new Error('blocked')},setItem:()=>{throw new Error('blocked')}};
 global.document={get cookie(){return cookie},set cookie(value){cookie=value.split(';')[0]}};
 try{
  assert.equal(readConsentChoice(),null);
  assert.equal(persistConsentChoice(false).persisted,true);assert.equal(readConsentChoice().marketing,false);
  assert.ok(cookie.startsWith(CONSENT_KEY+'='));
  assert.equal(persistConsentChoice(true).persisted,true);assert.equal(hasMarketingConsent(),true);
  global.document={get cookie(){return cookie},set cookie(value){}};
  assert.equal(persistConsentChoice(false).persisted,false);assert.equal(readConsentChoice().marketing,false);assert.equal(hasMarketingConsent(),false);
  global.document={get cookie(){return ''},set cookie(value){}};
  const failed=persistConsentChoice(true);assert.equal(failed.persisted,false);assert.equal(readConsentChoice().marketing,false);assert.equal(hasMarketingConsent(),false);
 }finally{
  global.localStorage={getItem:()=>stored,setItem:(key,value)=>{stored=value}};persistConsentChoice(false);
  Object.assign(global,previous);
 }
});
test('Cookie settings are inline on the policy page, with no floating settings widget',()=>{
 const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
 const CookieConsent=require('../components/bulex/CookieConsent.tsx').default,Legal=require('../components/bulex/Legal.tsx').default;
 for(const locale of ['en','nl']){
  const shell=renderToStaticMarkup(React.createElement(CookieConsent,{locale}));assert.doesNotMatch(shell,/class="bx-cookie-settings"/);
  const policy=renderToStaticMarkup(React.createElement(Legal,{locale,page:'cookies'}));assert.match(policy,/class="bx-cookie-policy-settings"/);
  assert.doesNotMatch(renderToStaticMarkup(React.createElement(Legal,{locale,page:'privacy'})),/class="bx-cookie-policy-settings"/);
 }
});

test('GSC fixes: robots omits unsupported Host directive, Service JSON-LD omits reviews, redirects strip _rsc, and 404 never links to /nl',async()=>{
 const {renderToStaticMarkup}=require('react-dom/server');
 const brand=require('../config/bulex/brand.ts'),previous=brand.bulexIndexable;brand.bulexIndexable=true;
 const Page=require('../app/bulex/[locale]/[[...path]]/page.tsx').default;
 const NotFound=require('../app/not-found.tsx').default;
 try{
  const robots=await require('../app/robots.ts').default();
  assert.equal('host' in robots,false,'robots.txt must not emit non-standard Host directive ignored by Googlebot');
  assert.deepEqual(robots.rules.disallow,['/bulex/nl','/bulex/en','/bulex/fr','/api/']);

  // Service & Solution JSON-LD must never include aggregateRating/review (invalid Review snippets parent_node in GSC)
  for(const locale of ['nl','en','fr']){
   for(const service of getServices(locale)){
    const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'services',service.slug)).segments})}));
    const match=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert.ok(match,`JSON-LD missing on ${locale}/${service.slug}`);
    const ld=JSON.parse(match[1].replace(/\\u003c/g,'<'));
    const serviceNode=ld['@graph'].find(n=>n['@type']==='Service');
    assert.ok(serviceNode,`Service node missing on ${locale}/${service.slug}`);
    assert.equal('aggregateRating' in serviceNode,false);
    assert.equal('review' in serviceNode,false);
    const orgNode=ld['@graph'].find(n=>Array.isArray(n['@type'])&&n['@type'].includes('LocalBusiness'));
    assert.ok(orgNode&&orgNode.address&&orgNode.geo&&orgNode.hasMap);
   }
   for(const solution of getSolutions(locale)){
    const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'solutions',solution.slug)).segments})}));
    const match=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    const ld=JSON.parse(match[1].replace(/\\u003c/g,'<'));
    const serviceNode=ld['@graph'].find(n=>n['@type']==='Service');
    assert.ok(serviceNode);
    assert.equal('aggregateRating' in serviceNode,false);
    assert.equal('review' in serviceNode,false);
   }
  }

  // Legacy redirects strip _rsc query parameter while preserving normal query parameters
  const nlRedirect=bulexMiddleware(request('/nl/contact?_rsc=abc123&ref=test'));
  assert.equal(nlRedirect.status,308);
  assert.equal(new URL(nlRedirect.headers.get('location')).pathname,'/contact');
  assert.equal(new URL(nlRedirect.headers.get('location')).search,'?ref=test');
  const frRedirect=bulexMiddleware(request('/fr/plombier/anvers?_rsc=xyz'));
  assert.equal(frRedirect.status,308);
  assert.equal(new URL(frRedirect.headers.get('location')).pathname,'/fr/plombier/antwerpen');
  assert.equal(new URL(frRedirect.headers.get('location')).search,'');

  // 404 page links to canonical locale home (never /nl)
  for(const [hdr,expectedHref] of [['nl','/'],['en','/en'],['fr','/fr'],['','/']]){
   seoRequestHeaders=new Headers(hdr?{host:'bulex-loodgieter.com','x-bulex-locale':hdr}:{host:'bulex-loodgieter.com'});
   const html=renderToStaticMarkup(await NotFound());
   assert.ok(html.includes(`href="${expectedHref}"`),`Expected ${expectedHref} in 404 for ${hdr}`);
   assert.doesNotMatch(html,/href="\/nl(?:"|\/)/);
  }

  // Thin legacy advice stubs (~25-32 words) and utility/legal pages stay live with noindex and are excluded from sitemap.xml
  const {isIndexableAdvice,isIndexableArea,isIndexablePageKey}=require('../config/bulex/indexability.ts');
  const {generateMetadata}=require('../app/bulex/[locale]/[[...path]]/page.tsx');
  const sitemapEntries=await require('../config/bulex/sitemap.ts').default();
  for(const locale of ['nl','en','fr']){
   for(const key of ['privacy','cookies','consumer','accessibility','terms','legal']){
    assert.equal(isIndexablePageKey(key),false,`${locale}:${key}`);
    const urlPath=href(locale,key);
    assert.equal(sitemapEntries.some(e=>new URL(e.url).pathname===urlPath),false,`${locale}:${key} excluded from sitemap`);
    const meta=await generateMetadata({params:Promise.resolve({locale,path:parsePublicPath(urlPath).segments})});
    assert.equal(meta.robots.index,false,`${locale}:${key} robots.index`);
    assert.equal(meta.robots.follow,true,`${locale}:${key} robots.follow`);
    assert.equal(Boolean(meta.alternates?.languages),false,`${locale}:${key} hreflang`);
   }
  }
  const htmlSitemapMeta=await require('../app/sitemap/page.tsx').generateMetadata();
  assert.equal(htmlSitemapMeta.robots.index,false);
  for(const locale of ['nl','en','fr']){
   for(const article of getAdvice(locale)){
    const urlPath=href(locale,'blog',article.slug);
    const inSitemap=sitemapEntries.some(e=>new URL(e.url).pathname===urlPath);
    const expected=isIndexableAdvice(article);
    assert.equal(inSitemap,expected,`${locale}:${article.slug} sitemap`);
    const meta=await generateMetadata({params:Promise.resolve({locale,path:parsePublicPath(urlPath).segments})});
    assert.equal(meta.robots.index,expected,`${locale}:${article.slug} robots.index`);
    assert.equal(Boolean(meta.alternates?.languages),expected,`${locale}:${article.slug} hreflang`);
   }
   const unprofiledMeta=await generateMetadata({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'areas','seraing')).segments})});
   assert.equal(unprofiledMeta.robots.index,false);
   assert.equal(Boolean(unprofiledMeta.alternates?.languages),false);
  }

  // Indexed Brussels communes meet >=45% unique main-content gate and have zero Vaillant leaks
  const indexedSlugs=require('../data/city-data.ts').getAllSlugsNl().filter(isIndexableArea);
  assert.equal(indexedSlugs.length,19);
  for(const locale of ['nl','en','fr']){
   const bags={};
   for(const slug of indexedSlugs){
    const html=renderToStaticMarkup(await Page({params:Promise.resolve({locale,path:parsePublicPath(href(locale,'areas',slug)).segments})}));
    assert.doesNotMatch(html,/vaillant/i,`${locale}:${slug}`);
    const main=(html.match(/<main[^>]*>([\s\S]*?)<\/main>/)||['',''])[1].replace(/<[^>]+>/g,' ').toLowerCase();
    bags[slug]=main.match(/[a-zàâäéèêëïîôöùûüç0-9]+/g)||[];
    assert.ok(bags[slug].length>=300,`${locale}:${slug} words=${bags[slug].length}`);
   }
   for(let i=0;i<indexedSlugs.length;i++){
    for(let j=i+1;j<indexedSlugs.length;j++){
     const a=bags[indexedSlugs[i]],b=bags[indexedSlugs[j]];
     const sa=new Set(a.slice(0,-2).map((_,k)=>a[k]+' '+a[k+1]+' '+a[k+2]));
     const sb=new Set(b.slice(0,-2).map((_,k)=>b[k]+' '+b[k+1]+' '+b[k+2]));
     let u=0;for(const g of sa)if(!sb.has(g))u++;
     assert.ok(100*u/sa.size>=45,`${locale} ${indexedSlugs[i]} vs ${indexedSlugs[j]} uniqueness=${(100*u/sa.size).toFixed(1)}%`);
    }
   }
  }

  // Blog posts and editorial blocks have unique sections in NL, EN, and FR
  const {blogPosts}=require('../config/bulex/blog.ts');
  const editorial=require('../config/bulex/editorial.json');
  for(const post of blogPosts){
   for(const locale of ['nl','en','fr']){
    const bodies=post.sections.map(s=>s.body[locale]);
    assert.equal(new Set(bodies).size,bodies.length,`${post.id}:${locale}`);
   }
  }
  for(const locale of ['nl','en','fr']){
   const firstBlocks=Object.values(editorial).map(v=>v[locale][0].text);
   assert.equal(new Set(firstBlocks).size,firstBlocks.length,`editorial:${locale}`);
  }
 }finally{
  brand.bulexIndexable=previous;
  seoRequestHeaders=new Headers({host:'localhost:3001'});
 }
});
