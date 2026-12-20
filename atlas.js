const root = new URL('.', document.currentScript.src)
for (const image of document.querySelectorAll('.headshot, .portrait img')) {
  function hideUnavailableArt() {
    image.hidden = true
    const link = image.closest('figure')?.querySelector('a')
    if (link) link.textContent = 'View portrait on Rick Riordan’s site'
  }
  image.addEventListener('error', hideUnavailableArt)
  if (image.complete && !image.naturalWidth) hideUnavailableArt()
}
const box = document.querySelector('.lookup')
const input = box.querySelector('input')
const list = document.querySelector('#matches')
const clean = s => s.normalize('NFD').replace(/[\u0300-\u036f’']/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
function search(){
  const q = clean(input.value)
  list.replaceChildren()
  list.hidden = !q
  if (!q) return
  const seen = new Set()
  const ranked = entries.map(([name,path,type,extras])=>{
    const n = clean(name)
    const score = n===q ? 5 : n.startsWith(q) ? 4 : n.includes(q) ? 3 : clean(extras).includes(q) ? 2 : q.split(' ').every(w=>clean(name+' '+extras).includes(w)) ? 1 : 0
    return {name,path,type,n,score}
  }).filter(x=>x.score).sort((a,b)=>b.score-a.score || a.path.includes('#')-b.path.includes('#'))
  for (const x of ranked){
    if(seen.has(x.n)) continue
    seen.add(x.n)
    const a=document.createElement('a')
    a.href=new URL(x.path,root)
    a.textContent=x.name
    const small=document.createElement('small')
    small.textContent=x.type
    a.append(small)
    list.append(a)
    if(seen.size===9) break
  }
  if(!list.childElementCount) list.textContent='No matches. Try a shorter name.'
}
input.oninput=search
input.onfocus=search
input.onclick=search
list.onclick=()=>list.hidden=true
box.onfocusout=e=>{if(!box.contains(e.relatedTarget)) list.hidden=true}
document.addEventListener('keydown',e=>{
  if(e.key==='/' && e.target!==input && !e.ctrlKey && !e.metaKey){
    e.preventDefault()
    input.focus()
    input.select()
  }
  if(!box.contains(e.target))return
  if(e.key==='Escape'){input.focus();list.hidden=true}
  if(e.key==='Enter' && e.target===input){if(list.hidden)search();else list.firstElementChild?.click()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault()
    if(list.hidden)search()
    const choices=[input,...list.children]
    choices[(choices.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length].focus()
  }
})
