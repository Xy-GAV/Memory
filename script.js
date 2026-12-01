const textBox = document.getElementById("textBox");
let speaker = "";
let speakerFull = "";
let typing = false;
let typeSpeed = 50;

let ranInt = 1

let pearl1Text = [
    " ",
    "Plush COTTON ASSUREDLY is soft beneath you. And the droning bleat of the creature sheared to make it buzzed rezonantly in your ear. Not that you heard it, really. Just a good imagination.",
    " ",
    "HZY Compared to him/it/thing/them/god/god/everything you're an utter joy.",
    " ",
    "Hey.",
    " ",
    " Are you even listening to me?",
    " ",
    "??? ...",
    "??? ",
    "??? Yes",
    "??? ",
    " ",
    "I have a theory",
    " ",
    "HZY About why the world stopped expanding.",
    "HZY ",
    "THEY/IT/PERSON/THING/HEAVAN/HEAVAN/HEA- doesn't turn your way. The only acknowldgement recived is continued silence to talk into. But then again, you weren't displeased with this.",
    " ",
    "??? To add to my list?",
    "??? ",
    "Yes.",
    " ",
    "??? What?",
    "??? ",
    "HZY Ozymandias.",
    "HZY ",
    "You would not know the poem. Who the stars look up to when they plead for answers from the sky.",
    " ",
    "??? Certainly a theory.",
    "??? ",
    "I'm being serious.",
    " ",
    "??? ...",
    "??? Elaborate.",
    " ",
    "I meant what I said. I said what I meant.",
    " ",
    "There is a god for the gods. And it is cruel.",
    " ",
    "??? So you've given it a name?",
    "???",
    "I stared into the emptyness of consumption and made a statment to the sky. If I am real, you are too. It wasn't a reply per say, but a shudder in my bones, and people have burned worlds for less.",
    " ",
    "''No.''",
    "??? No, you're not real, or 'no' they aren't?",
    "???",
    "No",
    " ",
    "??? Now you're being obtuse.",
    "???",
    "Nope. All your thing, hon.",
    " ",


];

let textCounter = 0;


//----------------------------Variables----------------------------------------//


//When return pressed


document.addEventListener('keyup' , (e) => {
    if(e.keyCode === 13 || e.keyCode === 32){
        if(typing===false){
            console.log(typeSpeed);
            textCounter+=1
            nameTag();
            cutscene1();
            console.log(textCounter);
            randoFont()
            typerep(document.getElementById('textBox'));
            console.log(typing);
        }
        
    }
})

function randoFont(){
    getRandomInt(1,5)
    if(ranInt===1){
        textBox.style.fontFamily = "'Coral Pixels'"
    }
    else if (ranInt===2){
        textBox.style.fontFamily = "'Sankofa Display'"
    }
    else if(ranInt===3){
        textBox.style.fontFamily = "'Micro 5'"
    }
    else if(ranInt===4){
        textBox.style.fontFamily = "'Barrio'"
    }
    else{
        textBox.style.fontFamily = "'Bytesized'"
    }
}

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    ranInt = Math.floor(Math.random() * (max - min + 1)) + min;
}

// document.addEventListener('keyup' , (e) => {
//     if(e.keyCode === 69){
//         typeSpeed = 40;
//         console.log(typeSpeed);
//     }
// })

// document.addEventListener('keydown' , (e) => {
//     if(e.keyCode === 69){
//         typeSpeed = 10
//         console.log(typeSpeed);
//     } else{
//         typeSpeed = 40;
//         console.log(typeSpeed);
//     }
// })

//--------------------Functions------------------------------------------//

function typerep(Element){
    typing = true;
    let i = 0;
    const Text = document.getElementById("textBox").textContent;
    $("#textBox").text("");
    console.log(Text)

    const IntervalID = setInterval(function(){
        Element.innerHTML+= Text[i];
        i++;

        document.addEventListener('keyup' , (e) => {
            if(typing=true && e.keyCode === 13 || e.keyCode === 32){
                clearInterval(IntervalID);
                $("#textBox").text("");
                Element.innerHTML = Text;
                i = 0;
                typing=false
                console.log(i)
                return;
            }
        })
        

        if(i === Text.length){
             console.log(i)
            clearInterval(IntervalID);
            typing=false
        }

    },typeSpeed)
}


function nameTag(){
    if(pearl1Text[textCounter].includes("???")){

        console.log("??? is talking");
        speaker = "???";
        
        speakerFull = "???";
        console.log(speakerFull);
        textBox.style.filter = "blur(0px)"
    }
    else if (pearl1Text[textCounter].includes("HZY")){

        console.log("hazy text");
        speaker = "HZY";
        
        speakerFull = "";
        console.log(speakerFull);
        textBox.style.filter = "blur(3.5px)"
    }
    else if (pearl1Text[textCounter].includes("LvBlm")){

        console.log("Lavender is talking");
        speaker = "LvBlm";
        
        speakerFull = "Lavender\'Bloom";
        console.log(speakerFull);
    }
    else {

        console.log("nobody is talking");
        speaker = "";
        
        speakerFull = "";
        console.log(speakerFull);
        textBox.style.filter = "blur(0px)"

    };
    
    
}

function cutscene1(){
    // $("#textBox").text("");
    $("#textBox").text(pearl1Text[textCounter].replace(speaker, ""));
    $("#nameTag").text(speakerFull)

    //$("#textBox").text(pearl1Text[textCounter]);
}
