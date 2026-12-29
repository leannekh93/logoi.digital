const features=[
 ["What does this do for my business?","Turn missed enquiries into more jobs."],
 ["How does it work when I'm busy?","Never miss a lead again."],
 ["Will I get more messages to deal with?","No. Just qualified leads."],
 ["How do I turn enquiries into customers?","Get more bookings."],
 ["How do I know who's ready to proceed?","Track payment progress."],
 ["What happens if they don't complete it?","Automatic follow-ups."]
];
let current=0;
const title=document.getElementById('feature-title');
const description=document.getElementById('feature-description');
const count=document.getElementById('slide-count');
const dots=document.getElementById('dots');
const cards=document.getElementById('feature-cards');
function showFeature(index){
 current=(index+features.length)%features.length;
 title.textContent=features[current][0];
 description.textContent=features[current][1];
 count.textContent=String(current+1).padStart(2,'0')+' / 06';
 [...dots.children].forEach((el,i)=>el.classList.toggle('active',i===current));
 [...cards.children].forEach((el,i)=>el.classList.toggle('active',i===current));
}
features.forEach((feature,i)=>{
 const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label','Show feature '+(i+1));dot.addEventListener('click',()=>showFeature(i));dots.appendChild(dot);
 if(i>0){const card=document.createElement('button');card.type='button';card.className='mini-card';card.innerHTML='<strong>'+feature[0]+'</strong><span>'+feature[1]+'</span>';card.addEventListener('click',()=>showFeature(i));cards.appendChild(card);}
});
document.querySelector('.prev').addEventListener('click',()=>showFeature(current-1));
document.querySelector('.next').addEventListener('click',()=>showFeature(current+1));
showFeature(0);
