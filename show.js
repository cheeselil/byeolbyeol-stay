const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const svg = id=>'<svg viewBox="0 0 32 32" aria-hidden="true"><use href="#'+id+'"/></svg>';
const cast=[
 ['woohyeok','반우혁','MC',35,'어? 나 불편해? 하하!','외모에 개그가 묻혀 진행을 시작한 타고난 MC. 어색한 침묵도 웃음으로 바꾼다. 오늘의 난제는 제작진에게서 저녁 반찬 한 가지 더 얻어 내기!'],
 ['sori','안소리','배우',34,'어머, 제 얘기 하고 있었어요?','온 가족이 반가워하는 국민배우. 막내의 간식 취향에 스태프 생일까지 챙기는 맏언니. 같은 안씨 재휘와는 만났다 하면 남매 싸움이다.'],
 ['jaehwi','안재휘','배우',33,'네, 제가 할게요. 이기면 뭐 주시는데요?','군복부터 정장까지, 입었다 하면 흥행하는 로코의 얼굴. 느긋하게 웃다가도 승부가 걸리면 순식간에 판을 뒤집는다.'],
 ['eunchae','손은채','먹방 크리에이터',28,'그 얘기 조금만 이따 하면 안 돼요? 배고프당…','구독자 1,280만 명과 한 끼를 나누는 ‘먹은채’. 점심을 먹으며 저녁 메뉴를 고민한다. 방전된 아이돌들 몫의 간식도 잊지 않는다.'],
 ['minjun','허민준','오프비트 메인보컬',25,'저, 저 랩 안 함다. 노래하는데요…','날카로운 눈매에 은발을 휘날리며 등장한 오프비트의 메인보컬. 카메라가 켜지면 애교도 몸개그도 풀가동! 녹화가 끝나면 충전할 곳부터 찾는다.'],
 ['haru','추하루','데이팝 메인댄서',23,'아, 저 눈치 진짜 빨라요! 방금도 알았어요!','춤 한 번으로 챌린지 열풍을 일으킨 데이팝의 무대 장인. 누구든 금방 친구가 되는 별내민박 막내. 잠깐, 그건 아직 말하면 안 되는데…!']
];
const modes=[
 ['파일럿 첫날','첫 장면부터 합류하기','6월 1일 오전, 오프비트의 매니저로 별내민박에 왔다. 승합차 문을 열기 직전, 조연출에게 문자를 보낸다. “민준이 지금 내려도 될까요?”'],
 ['자유 설정','기존 인연과 장소 정하기','나는 별내리에서 나고 자란 사진작가다. 추하루와는 데뷔 전부터 아는 사이. 파일럿 녹화가 끝난 날 저녁, 별내슈퍼 앞에서 오랜만에 하루를 마주친다. “너 아직도 저 아이스크림 먹어?”']
];
$('#faces').innerHTML=cast.map(([key,name],i)=>`<a href="#cast" data-cast="${i}" data-person="${key}" aria-label="${name} 소개"><img src="assets/arrival/${key}.webp" alt="${name}" fetchpriority="high"><span>${name}</span></a>`).join('');
$('.stars').innerHTML=[[5,44,34],[11,73,14],[17,51,24],[24,69,36],[30,42,14],[35,82,18],[65,80,19],[71,37,32],[77,64,23],[86,49,19],[96,72,46],[91,28,12]].map(([x,y,n],i)=>`<svg viewBox="0 0 24 24" style="left:${x}%;top:${y}%;width:${n}px"><use href="#${i%3?'shine':'star'}"/></svg>`).join('');
$('.portraits').innerHTML=cast.map(([k,n],i)=>`<button data-cast="${i}" aria-controls="bio"><img loading="lazy" src="assets/cast/${k}-thumb.webp" alt="">${n}</button>`).join('');
function bio(i){
 const [k,name,role,age,q,t]=cast[i];
 $$('.portraits button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 $('#bio').innerHTML=`<img src="assets/cast/${k}-detail.webp" alt="${name}"><div><b>${role} · ${age}세</b><h3>${name}</h3><blockquote>“${q}”</blockquote><p>${t}</p></div>`
}
bio(0);$$('[data-cast]').forEach(b=>b.onclick=()=>bio(+b.dataset.cast));
const dialog=$('dialog');let timer;
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('on'),2000)}
async function copy(t,b){
 let good=false;try{await navigator.clipboard.writeText(t);good=true}catch{
 let el=document.createElement('textarea');el.value=t;(dialog.open?dialog:document.body).append(el);el.select();try{good=document.execCommand('copy')}catch{}el.remove()}
 if(!good){window.prompt('직접 복사해 주세요',t);return}
 if(dialog.open){b.textContent='복사 완료!'}else toast(t+' 복사 완료')
}
$$('[data-sample]').forEach(b=>b.onclick=()=>{
 const [tag,name,t]=modes[b.dataset.sample];
 $('#sample').innerHTML=`<b>${tag}</b><h3>${name}</h3><p>${t}</p><small>예시를 복사해 내 페르소나에 맞게 바꿔 보세요.</small><button class="cta" id="copyScene">예시 복사하기</button>`;
 $('#copyScene').onclick=e=>copy(t,e.currentTarget);dialog.showModal()
});
$('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const menu=$('.hamb');function openMenu(active){menu.setAttribute('aria-expanded',active);$('nav').classList.toggle('open',active)}
menu.onclick=()=>openMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
