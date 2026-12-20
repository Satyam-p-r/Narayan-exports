(()=>{'use strict';
 const t=k=>translations[document.documentElement.lang]?.[k]||translations.en[k]||k;
 function openInquiry(params){location.href='inquiries.html?'+new URLSearchParams(params)+'#contact'}
 document.addEventListener('click',e=>{
  const b=e.target.closest('.product-pill,.city-pill,[data-category]');
  if(b){e.preventDefault();const text=b.dataset.category||(b.classList.contains('city-pill')?b.querySelector('strong').textContent+' — '+b.querySelector('[data-i18n]').textContent:b.textContent.trim());b.setAttribute('aria-pressed','true');openInquiry({service:'Sourcing',product:text});return}
  const copy=e.target.closest('[data-copy-wechat]');if(!copy)return;
  const status=copy.parentElement.querySelector('.copy-status');
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText('imhnv4000').then(()=>{status.textContent=t('wechat_copied')}).catch(()=>{status.textContent='imhnv4000'})}else{status.textContent='imhnv4000'}
 });
 const form=document.querySelector('#enquiry');if(!form){if(location.hash==='#contact')location.replace('inquiries.html#contact');return;}
 const fields=form.elements;const query=new URLSearchParams(location.search);
 if([...fields.Service.options].some(o=>o.value===query.get('service')))fields.Service.value=query.get('service');
 function mode(){const study=fields.Service.value==='Admission in China';
  form.querySelector('.dynamic-trade').hidden=study;
  form.querySelector('.dynamic-study').hidden=!study;
  fields.Product.disabled=fields.Quantity.disabled=study;fields.Product.required=!study;
  fields.Program.disabled=fields['Study level'].disabled=!study;fields.Program.required=study;
  const label=document.querySelector('#country-label');label.dataset.i18n=study?'inquiry_residence_country':'inquiry_destination_country';label.dataset.original=translations.en[label.dataset.i18n];label.textContent=t(label.dataset.i18n);
 }
 mode();
 const product=query.get('product');if(product)(fields.Service.value==='Admission in China'?fields.Program:fields.Product).value=product.slice(0,300);
 if(query.get('topic'))fields.Requirements.value=query.get('topic').slice(0,1800);
 fields.Service.addEventListener('change',()=>{for(const key of ['Product','Program','Country'])fields[key].setCustomValidity('');mode()});
 document.getElementById('language').addEventListener('change',mode);
 form.addEventListener('submit',e=>{
  e.preventDefault();for(const field of form.querySelectorAll('[required]:not(:disabled)')){if(!field.value.trim()){field.setCustomValidity('Please complete this field.');field.reportValidity();return}}
  const service=fields.Service.value,study=service==='Admission in China';
  const lines=[['Name',fields.Name.value],['Service',service],['Company',fields.Company.value],['Email',fields.Email.value],...(study?[['Program',fields.Program.value],['Study level',fields['Study level'].value],['Country of residence',fields.Country.value]]:[['Product / cargo',fields.Product.value],['Quantity',fields.Quantity.value],['Destination',fields.Country.value]]),['Requirements',fields.Requirements.value]];
  const message='Hello Harinarayan Trading Co. Ltd., I would like to enquire about:\n'+lines.filter(([,v])=>v.trim()).map(([k,v])=>'• '+k+': '+v.trim()).join('\n')+'\nPlease share the next steps.';
  if(e.submitter?.value==='email'){location.href='mailto:harryntc@icloud.com?subject='+encodeURIComponent('Harinarayan inquiry — '+service)+'&body='+encodeURIComponent(message)}else window.open('https://wa.me/8613246433786?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
 });
})();
