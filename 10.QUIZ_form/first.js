// const form = document.querySelector('form');

// const answer = {
//     q1: "sachin Tendulkar",
//     q2: "West Indies",
//     q3: "sachin Tendulkar",
//     q4: "264",
//     q5: "Muttiah Muralitharan"

// }


// form.addEventListener('submit',(e)=>{
//     e.preventDefault();

//     const data = new FormData(form);
//     let finalScore = 0;

//     for(let [name,value] of data.entries()){
//         if(answer[name]==value)
//             finalScore++;
         

//     }

//     document.getElementById('out').textContent = `you score is ${finalScore} out of 5`
// })

const form = document.querySelector('form');
const answer = {
    q1: "sachin tendulkar",
    q2: "west indies",
    q3: "sachin tendulkar",
    q4: "264",
    q5: "muttiah muralitharan"
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);
    let finalScore = 0;

    for (let [name, value] of data.entries()) {
        
        let userAns = value.trim().toLowerCase();
        let correctAns = answer[name].trim().toLowerCase();

        if (userAns === correctAns) {
            finalScore++;
        }
    }

    document.getElementById('out').textContent =
        `Your score is ${finalScore} out of 5`;

    form.reset();    
});
