"use strict";
const $=id=>document.getElementById(id),session=ThreePlaces.session();
const sites={
 bank:{center:160,cushionY:319,frogY:294,lanternX:242,lanternY:307},
 sill:{center:450,cushionY:237,frogY:225,lanternX:530,lanternY:242},
 alcove:{center:745,cushionY:286,frogY:262,lanternX:814,lanternY:278}
};
const textPlace={bank:"pond bank",sill:"windowsill",alcove:"alcove"};
let last="Fern is here. There’s no hurry.";
function translate(id,x,y){$(id).setAttribute("transform","translate("+x+" "+y+")");}
function show(id,visible){$(id).setAttribute("display",visible?"inline":"none");}
function render(){
 const v=session.snapshot(),s=v.state,rain=s.weather==="rain",spread=s.awning==="spread";
 $("cushion-place").value=s.cushion;$("lantern-place").value=s.lantern;$("weather").value=s.weather;$("awning").value=s.awning;
 $("bank-sky").setAttribute("fill",rain?"url(#sky-rain)":"url(#sky-clear)");$("window-sky").setAttribute("fill",rain?"url(#sky-rain)":"url(#sky-clear)");
 for(const id of ["rain-lines","window-rain"])show(id,rain);for(const id of ["sun","window-sun"])show(id,!rain);
 show("awning-spread",spread);show("awning-folded",!spread);
 const c=sites[s.cushion],f=sites[s.frog],l=sites[s.lantern];
 translate("cushion",c.center,c.cushionY);
 translate("fern",f.center,f.frogY-(s.cushion===s.frog?9:0));
 translate("lantern",l.lanternX,l.lanternY);translate("lantern-light",l.lanternX,l.lanternY-35);
 const description=(rain?"Gentle rain falls on the pond.":"The sky is clear.")+" The bank awning is "+s.awning+". Fern is at the "+textPlace[s.frog]+". The cushion is at the "+textPlace[s.cushion]+"; the lantern is at the "+textPlace[s.lantern]+".";
 $("arrangement").textContent=description;$("scene-desc").textContent=description;
 $("status").textContent=last;
 $("invite-note").textContent="Fern is at the "+textPlace[s.frog]+". "+(ThreePlaces.canInvite(s,"bank")?"The bank is available. ":"Fern may prefer staying out of the rain. ")+(ThreePlaces.canInvite(s,"alcove")?"The alcove is available.":"Place a cushion or lantern in the alcove to make another option.");
 $("undo").disabled=v.undoCount===0;
}
function act(kind,value){const r=session.act({kind,value});last=r.message;render();}
const bind=[["cushion-place","cushion"],["lantern-place","lantern"],["weather","weather"],["awning","awning"]];
bind.forEach(([id,kind])=>$(id).addEventListener("change",e=>act(kind,e.target.value)));
ThreePlaces.places.forEach(place=>$("invite-"+place).addEventListener("click",()=>act("invite",place)));
$("pause").addEventListener("click",()=>act("pause",""));
$("undo").addEventListener("click",()=>{last=session.undo().message;render();if($("undo").disabled)$("pause").focus();});
$("reset").addEventListener("click",()=>{last=session.reset().message;render();});
render();
