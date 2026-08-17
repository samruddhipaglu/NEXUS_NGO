const members=[
{name:"Rahul Atram",dept:"Electrical Engineering",hostel:"HJB Hall",year:"2nd Year",batch:"2025-26",type:"Member",photo:""},
{name:"Aman Kumar",dept:"Computer Science",hostel:"RP Hall",year:"3rd Year",batch:"2024-25",type:"Member",photo:""},
{name:"Aditya Singh",dept:"Mechanical Engineering",hostel:"LBS Hall",year:"2nd Year",batch:"2025-26",type:"Member",photo:""},
{name:"Sneha Das",dept:"Electronics",hostel:"MT Hall",year:"4th Year",batch:"2023-24",type:"Member",photo:""},
{name:"Priya Sharma",dept:"Mathematics",hostel:"SN Hall",year:"3rd Year",batch:"2024-25",type:"Member",photo:""},
{name:"Arjun Patel",dept:"Civil Engineering",hostel:"RP Hall",year:"1st Year",batch:"2026-27",type:"Member",photo:""}
];

function memberCard(m,i){
return `<article class="card"><div class="photo">${m.photo?`<img src="${m.photo}" alt="${m.name}">`:"👤"}</div><div class="card-body"><h3>${m.name}</h3><p class="muted">${m.dept}</p><span class="tag">${m.type}</span><div class="details"><span>${m.hostel}</span><span>${m.year}</span></div><div class="details"><span>${m.batch}</span><a href="profile.html?id=${i}" class="accent">Profile →</a></div></div></article>`
}
function renderMembers(){
const grid=document.querySelector("#memberGrid");if(!grid)return;
const q=(document.querySelector("#search")?.value||"").toLowerCase();
const d=document.querySelector("#department")?.value||"";
const y=document.querySelector("#year")?.value||"";
const h=document.querySelector("#hostel")?.value||"";
const result=members.filter(m=>(m.name+" "+m.dept+" "+m.hostel).toLowerCase().includes(q)&&(!d||m.dept===d)&&(!y||m.year===y)&&(!h||m.hostel===h));
grid.innerHTML=result.map(m=>memberCard(m,members.indexOf(m))).join("");
const empty=document.querySelector("#empty");if(empty)empty.style.display=result.length?"none":"block";
}
document.addEventListener("DOMContentLoaded",()=>{renderMembers();["search","department","year","hostel"].forEach(id=>document.querySelector("#"+id)?.addEventListener("input",renderMembers));});
