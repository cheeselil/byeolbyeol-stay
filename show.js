const $ = s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const svg = id=>'<svg viewBox="0 0 32 32" aria-hidden="true"><use href="#'+id+'"/></svg>';
const cast=[
 ['jaehwi','안재휘','배우',33,'네, 제가 할게요. 이기면 뭐 주시는데요?','군복부터 정장까지, 입었다 하면 흥행하는 로코의 얼굴. 느긋하게 웃다가도 승부가 걸리면 순식간에 판을 뒤집는다.'],
 ['sori','안소리','배우',34,'어머, 제 얘기 하고 있었어요?','온 가족이 반가워하는 국민배우. 막내의 간식 취향에 스태프 생일까지 챙기는 맏언니. 같은 안씨 재휘와는 만났다 하면 남매 싸움이다.'],
 ['minjun','허민준','오프비트 메인보컬',25,'저, 저 랩 안 함다. 노래하는데요…','날카로운 눈매에 은발을 휘날리며 등장한 오프비트의 메인보컬. 카메라가 켜지면 애교도 몸개그도 풀가동! 녹화가 끝나면 충전할 곳부터 찾는다.'],
 ['haru','추하루','데이팝 메인댄서',23,'아, 저 눈치 진짜 빨라요! 방금도 알았어요!','춤 한 번으로 챌린지 열풍을 일으킨 데이팝의 무대 장인. 누구든 금방 친구가 되는 별내민박 막내. 잠깐, 그건 아직 말하면 안 되는데…!'],
 ['woohyeok','반우혁','MC',35,'어? 나 불편해? 하하!','외모에 개그가 묻혀 진행을 시작한 타고난 MC. 어색한 침묵도 웃음으로 바꾼다. 오늘의 난제는 제작진에게서 저녁 반찬 한 가지 더 얻어 내기!'],
 ['eunchae','손은채','먹방 크리에이터',28,'그 얘기 조금만 이따 하면 안 돼요? 배고프당…','구독자 1,280만 명과 한 끼를 나누는 ‘먹은채’. 점심을 먹으며 저녁 메뉴를 고민한다. 방전된 아이돌들 몫의 간식도 잊지 않는다.']
];
const features=[
 ['town','tree','별내리','마을 한 바퀴, 같이 걸을래요?','복숭아밭을 지나면 옥빛 계곡 은하소가, 잣나무 숲길 끝엔 은하수가 보이는 별마루가 기다립니다. 해 질 무렵에는 물길을 따라 반딧불이도 만날 수 있어요.','이장 만복의 “잠깐이면 돼”를 믿었다간 해 질 때까지 밭에 있을지도 몰라요. 밭주인 태식과 수확을 돕거나 딸 유경과 복숭아를 포장해 보세요. 방송에서의 인기와 주민의 신뢰는 따로 쌓입니다.'],
 ['house','home','민박 생활','여섯 명이 한 지붕 아래!','문 닫았던 별내민박은 이제 출연진의 합숙소. 1층 거실과 주방에서 밥을 해 먹고 2층 남녀 숙소에서 하루를 마무리합니다. 장보기부터 설거지까지 누구와 나누느냐가 관건!','둘만 이야기하고 싶다면 별마루가 보이는 복도 끝 소파로. 다 같이 모이는 밤이라면 뒤뜰에서 모닥불을 피우고 못다 한 이야기를 꺼내 봐요.','fire','캠프파이어에서 쉬고 있는 반우혁'],
 ['mission','flag','미션','오늘은 제작진도 선수입니다','복불복부터 팀 대항전, 추리와 비밀 임무까지. 매일 다른 종목으로 별채의 주인을 가립니다. 승리 조건과 제한 시간, 동점 처리와 팀전 보상은 시작 전에 확인하세요.','규칙에 빈틈이 보인다면 우혁과 손을 잡고 강태오 PD에게 협상을 걸어 보세요. 매니저나 주민으로 현장을 지켜보다가 결정적인 힌트를 건넬 수도 있어요.'],
 ['penalty','bowl','벌칙','설거지, 누구 몫이죠?','반찬 선택권부터 설거지 면제까지, 별채 쟁탈전 틈틈이 작은 내기도 벌어집니다. 누가 이겨도 마을 사람들과 약속한 일은 끝까지 해내야 해요.','예를 들면 저녁 준비 전 제작진과 한 판! 출연진이 이기면 고기 한 접시 추가, 지면 식사 뒤 가마솥 닦기. 그날의 벌칙은 각 게임에서 정합니다.'],
 ['annex','key','별채 특권','하룻밤의 주인은 단 한 명','마당 오른편, 화단을 지나면 작은 거실과 전용 툇마루가 딸린 별채가 나옵니다. 오늘의 우승자는 다음 날 아침까지 독립 침실과 개인 욕실을 쓸 수 있어요.','혼자 푹 쉬거나 다른 사람에게 이용권을 양도할 수 있어요. 함께 있고 싶은 사람이 있다면 초대해도 좋아요. 초대는 상대가 수락해야 성립하고, 사용하지 않은 권리는 다음 날로 넘어가지 않아요.'],
 ['rec','cam','촬영과 방송','카메라가 꺼지고 난 뒤','제작진이 묻습니다. “아까 그때, 왜 웃으셨어요?” 같은 순간도 인터뷰 의자에 앉은 사람마다 대답이 달라집니다. 다른 멤버들은 직접 듣거나 방송을 보기 전까진 알 수 없어요.','파일럿 촬영과 실제 방영 사이엔 시차가 있어요. 방송에 나온 장면만 시청자가 볼 수 있고, 개인 인지도와 대중 호감도는 다르게 움직여요. 파일럿 반응에 따라 정규 편성과 3개월의 합숙이 결정됩니다.','interview','별내민박의 개인 인터뷰룸']
];
const modes=[
 ['파일럿 첫날','첫 장면부터 합류하기','6월 1일 오전, 오프비트의 매니저로 별내민박에 왔다. 승합차 문을 열기 직전, 조연출에게 문자를 보낸다. “민준이 지금 내려도 될까요?”'],
 ['자유 설정','기존 인연과 장소 정하기','나는 별내리에서 나고 자란 사진작가다. 추하루와는 데뷔 전부터 아는 사이. 파일럿 녹화가 끝난 날 저녁, 별내슈퍼 앞에서 오랜만에 하루를 마주친다. “너 아직도 저 아이스크림 먹어?”']
];
const commands=[['OOC','설정과 연출 상의'],['요약','지난 이야기 압축'],['점검','설정과 진행 오류 확인'],['커뮤','지금 뜬 인기글과 댓글'],['폰 허민준','지정 인물의 휴대폰'],['단톡','여섯 출연진의 단톡방'],['제작진톡','카메라 뒤 업무 대화'],['인스타 추하루','지정 인물의 피드'],['나무위키 나','인물 또는 내 공개 이력'],['대중반응','여론과 호감도 변화'],['별내리평판','주민들이 보는 멤버들과 나'],['이벤트','새로운 상황으로 한 턴 진행']];
$('#faces').innerHTML=cast.map(([key,name],i)=>`<a href="#cast" data-cast="${i}" aria-label="${name} 소개"><img src="assets/${key}.webp" alt="${name}" fetchpriority="high"><span>${name}</span></a>`).join('');
$('.stars').innerHTML=[[5,44,34],[11,73,14],[17,51,24],[24,69,36],[30,42,14],[35,82,18],[65,80,19],[71,37,32],[77,64,23],[86,49,19],[96,72,46],[91,28,12]].map(([x,y,n],i)=>`<svg viewBox="0 0 24 24" style="left:${x}%;top:${y}%;width:${n}px"><use href="#${i%3?'shine':'star'}"/></svg>`).join('');
$('.portraits').innerHTML=cast.map(([k,n],i)=>`<button data-cast="${i}" aria-controls="bio"><img loading="lazy" src="assets/cast/${k}-thumb.webp" alt="">${n}</button>`).join('');
function bio(i){
 const [k,name,role,age,q,t]=cast[i];
 $$('.portraits button').forEach((b,n)=>b.setAttribute('aria-pressed',i===n));
 $('#bio').innerHTML=`<img src="assets/cast/${k}-detail.webp" alt="${name}"><div><b>${role} · ${age}세</b><h3>${name}</h3><blockquote>“${q}”</blockquote><p>${t}</p></div>`
}
bio(0);$$('[data-cast]').forEach(b=>b.onclick=()=>bio(+b.dataset.cast));
$('.ico-nav').innerHTML=features.map(([id,ic,n])=>`<a href="#${id}">${svg(ic)}${n}</a>`).join('');
$('.features').innerHTML=features.map(([id,ic,n,t,a,b,p,alt])=>`<article id="${id}"><div><span>${svg(ic)}${n}</span><h3>${t}</h3></div><div><p>${a}</p><p>${b}</p></div>${p?'<img class="'+p+'" loading="lazy" src="assets/'+p+'.webp" alt="'+alt+'">':''}</article>`).join('');
$('.codes').innerHTML=commands.map(([n,d])=>`<button data-copy="/${n}" aria-label="/${n} 복사"><b>/${n}</b><span>${d}</span>${svg('copy')}</button>`).join('');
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
$$('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy,b));
$('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const menu=$('.hamb');function openMenu(active){menu.setAttribute('aria-expanded',active);$('nav').classList.toggle('open',active)}
menu.onclick=()=>openMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
