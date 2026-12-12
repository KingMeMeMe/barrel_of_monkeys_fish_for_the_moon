// getRandomInt from Mozilla MDN
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random#getting_a_random_integer_between_two_values
function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); 
  }

var notFirst = false;

const options = {
    rootMargin: "0px 0px -10%",
    scrollMargin: "0px",
    threshold: 1
  };

const callback = (entries) => {
    entries.forEach((entry) => {
        if (!(entry.isIntersecting)) {
            window.scrollBy(0,350);
        }

        if (entry.getBoundingClientRect().x <= window.innerWidth*0.5){
            window.scrollBy(window.innerWidth*0.3,0);
        }
    });
  };

const observer = new IntersectionObserver(callback, options);


window.onload = function(){
    addMonkey();
    notFirst = true;
    document.getElementById("0").style.top = '0';
    document.getElementById("0").style.right = '10%';
    document.getElementById("0").style.bottom = '';
}

var lastMonkeyID = 0;
var lastMonkeyVar = null;
var lastMonkeyColor = null;
var lastMonkeyPos = null;
var samePosCount = 0;
var reached = false;

const pitches = [0.75, 1.0, 2.0, 2.5]

function addMonkey() {
    let monkey = document.createElement('img');

    let monkeyVar = getRandomInt(1,7);
    let monkeyColor = getRandomInt(0,7);
    if ((monkeyVar == lastMonkeyVar) && (monkeyColor == lastMonkeyColor)) {
        while (monkeyColor == lastMonkeyColor){
            monkeyColor = getRandomInt(0,6);
        }
    }

    monkey.src = `static/${monkeyVar}_000${monkeyColor}.png`;
    monkey.setAttribute('id', lastMonkeyID)
    monkey.setAttribute('onclick', 'addMonkey()');
    monkey.style.anchorName = `--monkey-${lastMonkeyID}`;
   

    monkey.classList.add('monkey');

    if (reached){
        if (lastMonkeyPos == 'right') {
            monkey.classList.add('monkey_left');
            monkey.classList.add('right_left');
            lastMonkeyPos = 'left';
        } 
        else {
            monkey.classList.add('monkey_right');
            monkey.classList.add('left_right');
            lastMonkeyPos = 'right';
        }
    }
    else {
        if (getRandomInt(0, 3) < 2 || (lastMonkeyPos == 'left' && samePosCount > 1)){
            monkey.classList.add('monkey_right');

            if (lastMonkeyPos == 'right') {
                monkey.classList.add('right_right');
                samePosCount += 1;
            } else {
                monkey.classList.add('left_right');
                samePosCount = 0;
            }

            lastMonkeyPos = 'right';
        }
        else {
            monkey.classList.add('monkey_left');

            if (lastMonkeyPos == 'left') {
                monkey.classList.add('left_left');
                samePosCount += 1;
            } else {
                monkey.classList.add('right_left');
                samePosCount = 0;
            }

            lastMonkeyPos = 'left';

        }
    }


    document.getElementById('monkeyholder').appendChild(monkey);


    var thissound=document.getElementById('thump');
    thissound.mozPreservesPitch = false;
    const pitch_shift = pitches[Math.floor(Math.random() * pitches.length)];
    thissound.playbackRate = pitch_shift;
    thissound.volume = 0.5;
    thissound.play();



    if (notFirst) {
        monkey.style.positionAnchor = `--monkey-${lastMonkeyID-1}`;
        document.getElementById(lastMonkeyID-1).setAttribute('onclick', '');

        window.scrollBy(0,50);
        observer.observe(monkey);
    }
    let moon = document.getElementById('moon');
    var rect = monkey.getBoundingClientRect(); 
    if (notFirst && (rect.x <= window.innerWidth*0.25)){
        if (!reached){
            reached = true;
        }
    
        moon.style.opacity = '1';
        document.getElementById('actual_moon').style.transform = `translateX(${rect.x*0.25+20}px)`;

        document.getElementById('monkeyholder').style.width = (document.getElementById('monkeyholder').offsetWidth+10)+'px';

    }

    if (notFirst && (rect.x <= window.innerWidth*0.25)){
        document.getElementById('monkeyholder').style.width = (document.getElementById('monkeyholder').offsetWidth+75)+'px';
    }
    
    if ((document.getElementsByClassName('monkey').length)*200 > window.innerHeight) {
        document.getElementById('monkeyholder').style.height = (document.getElementById('monkeyholder').offsetHeight+150)+'px';
    } 

    

    
    setTimeout(function() {observer.disconnect();}, 500)
    
    

    lastMonkeyVar = monkeyVar;
    lastMonkeyColor = monkeyColor;
    lastMonkeyID += 1;


}