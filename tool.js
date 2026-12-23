const tool={
 sample:'2026-01-08T08:01:10Z ERROR request=77 payment timed out\n2026-01-08T08:01:00Z INFO request=77 started\n2026-01-08T08:01:05Z WARN request=77 retry\n2026-01-08T08:01:11Z ERROR request=78 payment timed out',
 run(text){
  const events=[],unparsed=[],errors=new Map(),requests=new Map()
  text.split(/\r?\n/).forEach((line,i)=>{
   if(!line.trim())return
   const time=line.match(/\d{4}-\d\d-\d\d[T ]\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:?\d\d)?/)?.[0]
   const ms=time?Date.parse(time.replace(' ','T')+(/Z|[+-]\d\d:?\d\d$/.test(time)?'':'Z')):NaN
   if(!Number.isFinite(ms)){unparsed.push(i+1);return}
   const level=line.match(/\b(INFO|DEBUG|WARN(?:ING)?|ERROR|FATAL|CRITICAL)\b/i)?.[0].toUpperCase()||'OTHER'
   const id=line.match(/\b(?:request(?:_?id)?|trace(?:_?id)?)[:=]\s*([\w.-]+)/i)?.[1]
   const event={time:new Date(ms).toISOString(),level,line:i+1,message:line.replace(time,'').trim()}
   events.push(event)
   if(id){if(!requests.has(id))requests.set(id,[]);requests.get(id).push(ms)}
   if(/ERROR|FATAL|CRITICAL/.test(level)){
    const key=event.message.replace(/\d+/g,'#')
    errors.set(key,(errors.get(key)||0)+1)
   }
  })
  events.sort((a,b)=>a.time.localeCompare(b.time))
  return {firstError:events.find(e=>/ERROR|FATAL|CRITICAL/.test(e.level))||null,errorCounts:Object.fromEntries(errors),
   requestSpansMs:Object.fromEntries([...requests].map(([k,v])=>[k,Math.max(...v)-Math.min(...v)])),unparsedLines:unparsed,timeline:events}
 }
}
