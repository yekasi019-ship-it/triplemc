
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    const status = button.closest(".copy-area")?.querySelector(".copy-status");
    try {
      await navigator.clipboard.writeText(value);
      if (status) status.textContent = "با موفقیت کپی شد.";
    } catch {
      if (status) status.textContent = "کپی خودکار در این مرورگر در دسترس نیست: " + value;
    }
  });
});
const menuButton=document.querySelector(".menu-toggle");
const menu=document.querySelector(".menu-panel");
if(menuButton && menu){
  menuButton.addEventListener("click",()=>{
    const opened=menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(opened));
  });
  document.addEventListener("click",(event)=>{
    if(!event.target.closest(".menu-wrap")){
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("keydown",(event)=>{
    if(event.key==="Escape"){
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.focus();
    }
  });
}
