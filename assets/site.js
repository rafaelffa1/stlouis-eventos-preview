const observer=new IntersectionObserver((entries)=>{entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add("show");observer.unobserve(entry.target);}})},{threshold:.16});document.querySelectorAll("[data-r]").forEach((el)=>observer.observe(el));

const form=document.getElementById("lead-form");
const feedback=document.getElementById("feedback");

form?.addEventListener("submit",(event)=>{event.preventDefault();const data=new FormData(form);const channel=event.submitter?.value||"whatsapp";const nome=data.get("nome")||"";const telefone=data.get("telefone")||"";const tipo=data.get("tipo")||"";const convidados=data.get("convidados")||"";const dataEvento=data.get("data")||"A definir";const regiao=data.get("regiao")||"A definir";const mensagem=data.get("mensagem")||"Sem detalhes adicionais por enquanto.";const origem=data.get("origem")||"Site ST. Louis";const lines=["Ola! Quero solicitar um orcamento para evento com a ST. Louis.","",`Origem: ${origem}`,`Nome: ${nome}`,`Telefone: ${telefone}`,`Tipo de evento: ${tipo}`,`Convidados: ${convidados}`,`Data prevista: ${dataEvento}`,`Regiao: ${regiao}`,`Detalhes: ${mensagem}`];if(channel==="email"){const subject=encodeURIComponent(`Orcamento de evento - ${nome||"ST. Louis"}`);const body=encodeURIComponent(lines.join("\n"));if(feedback){feedback.textContent="Abrindo o email com seu briefing...";}window.location.href=`mailto:stlouis.churrasco@gmail.com?subject=${subject}&body=${body}`;return;}if(feedback){feedback.textContent="Abrindo o WhatsApp com seu briefing...";}window.open(`https://api.whatsapp.com/send?phone=5561991580988&text=${encodeURIComponent(lines.join("\n"))}`,"_blank","noopener,noreferrer");});

const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightbox-image");
const lightboxCaption=document.getElementById("lightbox-caption");
const lightboxClose=document.getElementById("lightbox-close");

const closeLightbox=()=>{lightbox?.classList.remove("open");lightbox?.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");lightboxImage.src="";lightboxImage.alt="";lightboxCaption.textContent="";};
document.querySelectorAll(".gallery-trigger").forEach((trigger)=>{trigger.addEventListener("click",()=>{lightboxImage.src=trigger.dataset.image||"";lightboxImage.alt=trigger.dataset.alt||"";lightboxCaption.textContent=trigger.dataset.caption||"";lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");});});
lightboxClose?.addEventListener("click",closeLightbox);
lightbox?.addEventListener("click",(event)=>{if(event.target===lightbox){closeLightbox();}});
document.addEventListener("keydown",(event)=>{if(event.key==="Escape"&&lightbox?.classList.contains("open")){closeLightbox();}});
