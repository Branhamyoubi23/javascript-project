const question=[
  {
    "question": "Which Country Capital is named London?",
    "answers": [
      { "text": "France", "correct": false },
      { "text": "United Kingdom", "correct": true },
      { "text": "Poland", "correct": false },
      { "text": "Spain", "correct": false }
    ]
  },
  {
    "question": "From which Country President Biya Paul is from?",
    "answers": [
      { "text": "France", "correct": false },
      { "text": "United Kingdom", "correct": false },
      { "text": "Cameroon", "correct": true },
      { "text": "United State ", "correct": false }
    ]
  },
  {
    "question": "How is the Richest Person in the World?",
    "answers": [
      { "text": "Donald Trump", "correct": false },
      { "text": "Bill Gate", "correct": false },
      { "text": "Elon Musk", "correct": true },
      { "text": "Steave Jobs", "correct": false }
    ]
  },
  {
    "question": "What is the capital of Japan?",
    "answers": [
      { "text": "Beijing", "correct": false },
      { "text": "Seoul", "correct": false },
      { "text": "Tokyo", "correct": true },
      { "text": "Bangkok", "correct": false }
    ]
  },
  {
    "question": "What is the largest ocean on Earth?",
    "answers": [
      { "text": "Atlantic Ocean", "correct": false },
      { "text": "Indian Ocean", "correct": false },
      { "text": "Arctic Ocean", "correct": false },
      { "text": "Pacific Ocean", "correct": true }
    ]
  },
  {
    "question": "Which company is a major producer of microchips for AI?",
    "answers": [
      { "text": "Intel", "correct": false },
      { "text": "Nvidia", "correct": true },
      { "text": "IBM", "correct": false },
      { "text": "Microsoft", "correct": false }
    ]
  },
  {
    "question": "What is the highest mountain in Africa?",
    "answers": [
      { "text": "Mount Kenya", "correct": false },
      { "text": "Mount Kilimanjaro", "correct": true },
      { "text": "Mount Elgon", "correct": false },
      { "text": "Mount Cameroon", "correct": false }
    ]
  },
  {
    "question": "Who co-founded Google with Larry Page?",
    "answers": [
      { "text": "Mark Zuckerberg", "correct": false },
      { "text": "Jeff Bezos", "correct": false },
      { "text": "Sergey Brin", "correct": true },
      { "text": "Bill Gates", "correct": false }
    ]
  }
]
const questionElement=document.getElementById("question");
const Answerbutton=document.getElementById("answer-buttons");
const Nextbutton=document.getElementById("next-btn") ;
let currentquestionindex=0;
let score=0;

function startquiz(){
    currentquestionindex=0;
    score=0;
    Nextbutton.innerHTML="Next";
    showQuestion();
}

function showQuestion(){
    resetquiz();
    let currentquestion=question[currentquestionindex];
    let questionNum=currentquestionindex +1;
    questionElement.innerHTML=questionNum+". "+currentquestion.question;

    currentquestion.answers.forEach(ans=>{
        const button=document.createElement("button");
        button.innerHTML=ans.text;
        button.classList.add("btn");
        Answerbutton.appendChild(button);
        if(ans.correct){
            button.dataset.correct=ans.correct;
        }
        button.addEventListener("click",selectanswer)
    })
}
function resetquiz(){
    Nextbutton.style.display="none";
    while(Answerbutton.firstChild){
        Answerbutton.removeChild(Answerbutton.firstChild); 
    }
}

function selectanswer(e){
    const selectedbtn=e.target;
    const iscorrect=selectedbtn.dataset.correct==="true";
    if(iscorrect){
        selectedbtn.classList.add("correct");
        score++;
    }else{
        selectedbtn.classList.add("incorrect");
    }
    
    Array.from(Answerbutton.children).forEach(button =>{
       button.dataset.correct==="true"?button.classList.add("correct"):button.disabled=true;
       Nextbutton.style.display="block"; 
    })

}
function showscore(){
    resetquiz();
    questionElement.innerHTML=`you scored ${score} out of ${question.length};`
    Nextbutton.innerHTML="Play Again";
    Nextbutton.style.display="block"
}
function handlerNextbutton(){
    currentquestionindex++;
     if(currentquestionindex<question.length){
       showQuestion();

    }else{
        showscore();
    }

}

Nextbutton.addEventListener("click",()=>{
    if(currentquestionindex<question.length){
       handlerNextbutton();

    }else{
        startquiz();
    }
})
startquiz();
