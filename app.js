const shirt=document.querySelector('#shirt');
const print=document.querySelector('#print');
const shirtChoice=document.querySelector('#shirtChoice');
const printChoice=document.querySelector('#printChoice');
const sizeChoice=document.querySelector('#sizeChoice');

shirtChoice.addEventListener('change',()=>{shirt.src='./assets/shirts/'+encodeURIComponent(shirtChoice.value);});
printChoice.addEventListener('change',()=>{const src='./assets/prints/'+encodeURIComponent(printChoice.value);print.src=src;document.querySelector('#chestIcon').style.backgroundImage='url("'+src+'")';});

document.querySelector('#order').addEventListener('click',()=>{
  const order={shirt:shirtChoice.value,print:printChoice.value,size:sizeChoice.value};
  const tg=window.Telegram?.WebApp;
  if(tg){tg.sendData(JSON.stringify(order));tg.close();}
  else alert('Выбрано: '+shirtChoice.options[shirtChoice.selectedIndex].text+', '+printChoice.options[printChoice.selectedIndex].text+', размер '+sizeChoice.value+'. Открой сайт через Telegram Mini App для отправки заказа.');
});
if(window.Telegram?.WebApp) window.Telegram.WebApp.ready();