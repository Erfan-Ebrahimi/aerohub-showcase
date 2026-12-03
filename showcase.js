const dialog=document.querySelector('#image-dialog');
document.addEventListener('click',e=>{const button=e.target.closest('[data-image]');if(!button)return;const img=dialog.querySelector('img');img.src=button.dataset.image;img.alt=button.dataset.title;dialog.querySelector('strong').textContent=button.dataset.title;dialog.showModal();});
dialog?.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
