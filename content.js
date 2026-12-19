
const questions=[
  {
    "title": "Какой химический элемент имеет наибольшую температуру плавления среди всех элементов?",
    "options": [
      "Железо",
      "Вольфрам",
      "Титан",
      "Осмий"
    ],
    "key": "2"
  },
  {
    "title": "Какой объект Солнечной системы имеет самый длинный период вращения вокруг своей оси?",
    "options": [
      "Меркурий",
      "Венера",
      "Марс",
      "Юпитер"
    ],
    "key": "2"
  },
  {
    "title": "Как называется гипотетическая частица, которая могла бы переносить гравитационное взаимодействие в квантовой теории?",
    "options": [
      "Бозон Хиггса",
      "Гравитон",
      "Фотон",
      "Нейтрино"
    ],
    "key": "2"
  },
  {
    "title": "Кто из значимых персонажей умер в арке Маринфорд в аниме и манге «Ван-Пис»?",
    "options": [
      "Портгас Д. Эйс",
      "Эдвард Ньюгейт",
      "Шанкс",
      "Монки Д. Луффи",
      "Крокодайл",
      "Донкихот Дофламинго"
    ],
    "key": "1,2"
  },
  {
    "title": "Какие из перечисленных утверждений о чёрных дырах являются верными?",
    "options": [
      "Они обладают областью, из которой свет не может выйти",
      "Они обязательно имеют размер больше Солнца",
      "Их существование предсказывается общей теорией относительности",
      "Чёрные дыры можно непосредственно увидеть как обычные светящиеся объекты",
      "На границе чёрной дыры существует горизонт событий"
    ],
    "key": "1,3,5"
  },
  {
    "title": "Сколько граней имеет правильный додекаэдр?",
    "options": [],
    "key": "12"
  },
  {
    "title": "Как называется самая глубокая точка Мирового океана?",
    "options": [],
    "key": "бездна челленджера"
  },
  {
    "title": "Как называется процесс перехода вещества из газообразного состояния сразу в твёрдое, минуя жидкое?",
    "options": [],
    "key": "десублимация"
  },
  {
    "title": "Сколько букв имеет самое большое слово в русском языке?",
    "options": [],
    "key": "55 букв"
  },
  {
    "title": "Установите соответствие между научным объектом и областью науки, с которой он связан.",
    "options": [],
    "key": "б,г,в,а"
  }
];
function correct(n,a){
 const s=a.join(',').trim().toLowerCase().replace(/\s+/g,' ');
 return n===9 ? /^(55|55 букв)$/.test(s) : s===questions[n-1].key;
}
const form=document.querySelector('#quiz');
let page=0;
questions.forEach(({title,options},index)=>{
 const n=index+1, multi=n===4||n===5;
 const hint=n===10?'Выберите область науки для каждого объекта':n>5?'Введите краткий ответ':multi?'Выберите все правильные ответы':'Выберите один ответ';
 const fields=n===10?['Тахион','CRISPR-Cas9','Тёмная материя','Теломеры'].map(x=>`<label class="row">${x}<select required name="q10"><option value="">Выберите…</option><option value="а">Генетика</option><option value="б">Теоретическая физика</option><option value="в">Астрономия и космология</option><option value="г">Молекулярная биология</option></select></label>`).join(''):
 n>5?`<input required pattern=".*\\S.*" aria-label="Ваш ответ" name="q${n}" placeholder="Ваш ответ">`:
 options.map((x,j)=>`<label><input type="${multi?'checkbox':'radio'}" ${multi?'':'required'} name="q${n}" value="${j+1}">${x}</label>`).join('');
 form.insertAdjacentHTML('beforeend',`<fieldset hidden disabled><legend>Вопрос ${n} из 10</legend><nav>${'<i class="on"></i>'.repeat(n)+'<i></i>'.repeat(10-n)}</nav><h1>${title}</h1><small>${hint}</small>${fields}<footer><button type="button" class="knopka" onclick="show(page-1)">← Назад</button><button class="knopka">${n===10?'Результат':'Далее →'}</button></footer></fieldset>`);
});
function show(n){
 page=n;
 form.querySelectorAll('fieldset').forEach((el,i)=>el.hidden=el.disabled=i!==n);
 window.scrollTo(0,0);
}
form.onsubmit=e=>{
 e.preventDefault();
 if([4,5].includes(page)&&!form.querySelector('fieldset:not([hidden]) input:checked')) {
 const box=form.querySelector('fieldset:not([hidden]) input');
 box.setCustomValidity('Выберите хотя бы один ответ');box.reportValidity();box.setCustomValidity('');return;
 }
 if(page<10)return show(page+1);
 form.querySelectorAll('fieldset').forEach(el=>el.disabled=false);
 const data=new FormData(form);
 const errors=questions.map((q,i)=>i+1).filter(n=>!correct(n,data.getAll('q'+n)));
 const person=['surname','first','middle','group'].map(k=>data.get(k).trim()).filter(Boolean).join(' ');
 const score=10-errors.length;

 const get=id=>document.getElementById(id);
 form.hidden=true;
 get('results').hidden=false;
 get('student').textContent=person;
 get('ring').style.setProperty('--score',score*10+'%');
 get('percent').textContent=score*10+'%';
 get('headline').textContent=score===10?'Все ответы верны!':score>=8?'Отличный результат!':'Тест завершён';
 get('points').textContent='Верно: '+score+' из 10  ·  Ошибок: '+errors.length;
 const review=get('review');
 review.replaceChildren();
 questions.forEach((q,i)=>{
   const n=i+1, wrong=errors.includes(n);
   const item=document.createElement('details');
   if(wrong)item.className='miss';
   const summary=document.createElement('summary');
   const badge=document.createElement('span');
   badge.textContent=wrong?'Ошибка':'✓ Верно';
   summary.append(badge,'Вопрос '+n);
   item.append(summary);
   function line(value){
     const p=document.createElement('p');
     p.textContent=value;
     item.append(p);
   }
   function format(values){
     if(n===10)return values.map((v,j)=>{
       const select=form.querySelectorAll('select[name=q10]')[j];
       return select.parentElement.firstChild.textContent+' — '+select.querySelector('option[value="'+v+'"]').textContent;
     }).join(' • ');
     return values.map(v=>q.options.length?q.options[Number(v)-1]:v).join(', ');
   }
   line(q.title);
   line('Ваш ответ: '+format(data.getAll('q'+n)));
   if(wrong)line('Правильный ответ: '+format(q.key.split(',')));
   review.append(item);
 });
 get('headline').focus();
 window.scrollTo(0,0);
 get('again').onclick=()=>{
   form.reset();
   for(const k of ['surname','first','middle','group'])form.elements.namedItem(k).value=data.get(k);
   get('results').hidden=true;
   form.hidden=false;
   show(0);
 };
};
