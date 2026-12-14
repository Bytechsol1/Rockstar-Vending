const issues=[];
const required=['NEXT_PUBLIC_SITE_URL','SITE_ORIGIN','NEXT_PUBLIC_BUSINESS_APPROVED','UPSTASH_REDIS_REST_URL','UPSTASH_REDIS_REST_TOKEN'];
for(const key of required) if(!process.env[key]) issues.push(key+' is missing');
if(process.env.NEXT_PUBLIC_BUSINESS_APPROVED!=='true') issues.push('Business content is not approved');
for(const key of ['NEXT_PUBLIC_SITE_URL','SITE_ORIGIN']) { try {if(new URL(process.env[key]).protocol!=='https:') issues.push(key+' must be HTTPS');} catch {issues.push(key+' is not a valid URL');} }
if(!process.env.SUPPORT_WEBHOOK_URL && !(process.env.RESEND_API_KEY && process.env.MAIL_FROM && process.env.SUPPORT_EMAIL)) issues.push('Connect approved support delivery');
if(Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY)!==Boolean(process.env.TURNSTILE_SECRET_KEY)) issues.push('Configure both Turnstile keys together');
if(issues.length){ console.error('Launch checks require attention:\n'+issues.map(item=>'- '+item).join('\n')); process.exitCode=1; } else console.log('Environment checks passed. Complete the documented owner review before publishing.');