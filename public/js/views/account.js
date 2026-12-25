import { h, api, toast } from '../lib.js';
import { state, go, loadUser, renderChrome } from '../app.js';
export async function render({mode='auth',params=[]}={}) {
 const root=h('main',{class:'container'});
 if(!state.user){const box=h('section',{class:'panel'});box.append(h('h1',{},mode==='register'?'إنشاء حساب':'تسجيل الدخول'));
 const form=h('form',{class:'form'});const phone=h('input',{class:'input',type:'tel',placeholder:'رقم الهاتف',required:true,dir:'ltr'});const pass=h('input',{class:'input',type:'password',placeholder:'كلمة المرور',required:true});form.append(phone,pass);
 if(mode==='register'){const name=h('input',{class:'input',placeholder:'الاسم',required:true});form.prepend(name);}
 form.append(h('button',{class:'btn btn-primary',type:'submit'},mode==='register'?'إنشاء الحساب':'دخول'));
 form.addEventListener('submit',async e=>{e.preventDefault();try{await api(mode==='register'?'/api/account/register':'/api/account/login',{method:'POST',body:mode==='register'?{name:form.querySelector('input[placeholder="الاسم"]').value,phone:phone.value,password:pass.value}:{phone:phone.value,password:pass.value}});await loadUser();renderChrome();go('/account');}catch(x){toast(x.message,'err');}});
 box.append(form);root.append(box);return root;}
 const user=state.user;root.append(h('h1',{},'حسابي'),h('p',{},user.name||''),h('p',{},user.phone||''),h('button',{class:'btn btn-primary',onclick:async()=>{await api('/api/account/logout',{method:'POST'});state.user=null;renderChrome();go('/');}},'تسجيل الخروج'));return root;
}