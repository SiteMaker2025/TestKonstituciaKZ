const questions = [
{q:"1. Когда была принята Конституция РК 1993 г.?",a:["16 декабря 1991 г.","28 января 1993 г.","30 августа 1995 г.","7 марта 1994 г."],correct:1},
{q:"2. Сколько разделов было в Конституции 1993 г.?",a:["2","4","9","21"],correct:1},
{q:"3. Сколько глав было в Конституции 1993 г.?",a:["9","15","21","30"],correct:2},
{q:"4. Основная направленность Конституции 1993 г.:",a:["Развитие армии","Сохранение межнационального согласия","Развитие торговли","Усиление партий"],correct:1},
{q:"5. Государственный язык по Конституции 1993 г.:",a:["Русский","Казахский","Английский","Два языка"],correct:1},
{q:"6. Русский язык получил статус:",a:["Государственного","Международного","Языка межнационального общения","Регионального"],correct:2},
{q:"7. Территория Казахстана по Конституции 1993 г.:",a:["Делимая","Автономная","Целостная и неделимая","Федеративная"],correct:2},
{q:"8. Когда была принята Конституция 1995 г.?",a:["1993 г.","1994 г.","30 августа 1995 г.","1998 г."],correct:2},
{q:"9. Новая Конституция была принята:",a:["Парламентом","Президентом","На референдуме","Судом"],correct:2},
{q:"10. Сколько разделов в Конституции 1995 г.?",a:["4","7","9","12"],correct:2},
{q:"11. Форма правления по Конституции 1995 г.:",a:["Парламентская","Президентская","Монархия","Смешанная"],correct:1},
{q:"12. Президент РК является:",a:["Главой правительства","Главой государства","Главой парламента","Главой суда"],correct:1},
{q:"13. Конституция 1993 г. наделила всех граждан равными правами.",a:["Верно","Неверно"],correct:0},
{q:"14. Русский язык был объявлен государственным.",a:["Верно","Неверно"],correct:1},
{q:"15. Конституция 1995 г. определяет Казахстан как унитарное государство.",a:["Верно","Неверно"],correct:0},
{q:"16. Верховный Совет продолжал работать после 1994 г. без изменений.",a:["Верно","Неверно"],correct:1},
{q:"17. Единственным источником власти является народ.",a:["Верно","Неверно"],correct:0}
];

const form = document.getElementById("quizForm");
const progress = document.getElementById("progress");

let answers = {};
let checked = false;

questions.forEach((item,index)=>{

  const div=document.createElement("div");
  div.className="question";

  let html=`<div class="question-title">${item.q}</div><div class="answers">`;

  item.a.forEach((ans,i)=>{
    html+=`
      <label>
        <input type="radio" name="q${index}" value="${i}"
        onchange="selectAnswer(${index},${i})">
        ${ans}
      </label>
    `;
  });

  html+="</div>";
  div.innerHTML=html;
  form.appendChild(div);

});


function selectAnswer(q,a){

  if(checked) return;

  answers[q]=a;
  updateProgress();

}

function updateProgress(){

  const count=Object.keys(answers).length;
  progress.style.width=(count/questions.length*100)+"%";

}


function checkAnswers(){

  if(checked) return;

  let score=0;

  questions.forEach((q,i)=>{
    if(answers[i]==q.correct) score++;
  });

  document.getElementById("result").innerText=
    `Ваш результат: ${score} из ${questions.length}`;

  document.querySelectorAll("input").forEach(i=>i.disabled=true);

  checked=true;

}
