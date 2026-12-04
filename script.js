
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('nav a').forEach(a=>{if(a.href===location.href)a.classList.add('active');});
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent('JCB Training Enquiry - '+data.get('name'));const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nCourse: ${data.get('course')}\nMessage: ${data.get('message')}`);window.location.href=`mailto:info@example.com?subject=${subject}&body=${body}`;});}
