//=====================================================
// MARKET PREDICTION CALCULATOR
// Part 1
//=====================================================


// ----------------------
// Read Number
// ----------------------

function num(id){

    let value=parseFloat(document.getElementById(id).value);

    return isNaN(value)?0:value;

}



// ----------------------
// Distance Calculation
// ----------------------

function calculateDistance(){

    const spot=num("spot");
    const maxPain=num("maxPain");

    if(spot===0 || maxPain===0){

        document.getElementById("distance").value="";

        return 0;

    }

    const distance=Math.abs(spot-maxPain)/spot*100;

    document.getElementById("distance").value=distance.toFixed(2)+" %";

    return distance;

}



// ----------------------
// Candle Position
// ----------------------

function calculateClosePosition(){

    const high=num("high");
    const low=num("low");
    const close=num("close");

    if(high===low){

        document.getElementById("closePosition").value="";

        return 0;

    }

    const position=((close-low)/(high-low))*100;

    document.getElementById("closePosition").value=position.toFixed(2)+" %";

    return position;

}



//=====================================================
// FII FUTURE BUY / SELL
//=====================================================

function scoreFutureAmount(value){

    if(value>5000) return 25;

    if(value>=2500) return 20;

    if(value>=1500) return 15;

    if(value>=500) return 10;

    if(value>-500) return 0;

    if(value>=-1500) return -10;

    if(value>=-2500) return -15;

    if(value>=-5000) return -20;

    return -25;

}



//=====================================================
// FUTURE OI
//=====================================================

function scoreFutureOI(value){

    if(value>30000) return 15;

    if(value>=20000) return 12;

    if(value>=10000) return 8;

    if(value>=3000) return 5;

    if(value>-3000) return 0;

    if(value>=-10000) return -5;

    if(value>=-20000) return -8;

    if(value>=-30000) return -12;

    return -15;

}



//=====================================================
// CALL OI
//=====================================================

function scoreCallOI(value){

    if(value>100000) return 9;

    if(value>=50000) return 7;

    if(value>=20000) return 4;

    if(value>-20000) return 0;

    if(value>=-50000) return -4;

    if(value>=-100000) return -7;

    return -9;

}



//=====================================================
// PUT OI
//=====================================================

function scorePutOI(value){

    if(value<-100000) return 9;

    if(value<=-50000) return 7;

    if(value<=-20000) return 4;

    if(value<20000) return 0;

    if(value<=50000) return -4;

    if(value<=100000) return -7;

    return -9;

}



//=====================================================
// CASH
//=====================================================

function scoreCash(value){

    if(value>2000) return 2;

    if(value>=0) return 1;

    if(value>=-2000) return -1;

    return -2;

}



//=====================================================
// Store All Scores
//=====================================================

let scores={

    futureAmount:0,

    futureOI:0,

    callOI:0,

    putOI:0,

    cash:0,

    pcr:0,

    maxPain:0,

    vix:0,

    nifty:0,

    candle:0,

    technical:0,

    total:0

};



//=====================================================
// Calculate FII Module
//=====================================================

function calculateFIIScores(){

    scores.futureAmount=scoreFutureAmount(num("futureAmount"));

    scores.futureOI=scoreFutureOI(num("futureOI"));

    scores.callOI=scoreCallOI(num("callOI"));

    scores.putOI=scorePutOI(num("putOI"));

    scores.cash=scoreCash(num("cash"));

}



//=====================================================
// Auto Calculations
//=====================================================

document.getElementById("spot").addEventListener("input",calculateDistance);

document.getElementById("maxPain").addEventListener("input",calculateDistance);

document.getElementById("high").addEventListener("input",calculateClosePosition);

document.getElementById("low").addEventListener("input",calculateClosePosition);

document.getElementById("close").addEventListener("input",calculateClosePosition);
//=====================================================
// PART 2
// PCR
// MAX PAIN
// INDIA VIX
// MARKET EXHAUSTION
// TECHNICAL INDICATORS
//=====================================================



//=====================================================
// PCR
//=====================================================

function scorePCR(value){

    if(value<0.70) return -6;

    if(value<0.90) return -3;

    if(value<=1.10) return 0;

    if(value<=1.30) return 3;

    return 6;

}



//=====================================================
// MAX PAIN
//=====================================================

function scoreMaxPain(distance){

    if(distance<0.30) return 5;

    if(distance<0.70) return 3;

    if(distance<=1.20) return 0;

    return -5;

}



//=====================================================
// INDIA VIX
//=====================================================

function scoreVIX(value){

    if(value<-5) return 4;

    if(value<-2) return 2;

    if(value<=2) return 0;

    if(value<=5) return -2;

    return -4;

}



//=====================================================
// NIFTY DAILY MOVE
//=====================================================

function scoreNifty(value){

    if(value>2) return -10;

    if(value>=1) return -5;

    if(value>-1) return 0;

    if(value>=-2) return 5;

    return 10;

}



//=====================================================
// CANDLE STRENGTH
//=====================================================

function scoreCandle(position){

    if(position>90) return -5;

    if(position>=70) return -3;

    if(position>=30) return 0;

    if(position>=10) return 3;

    return 5;

}



//=====================================================
// TECHNICAL INDICATORS
//=====================================================

function scoreTechnical(){

    let score=0;

    if(document.getElementById("ema20").value==="Yes")
        score+=2;

    if(document.getElementById("ema50").value==="Yes")
        score+=2;

    if(document.getElementById("rsi").value==="Yes")
        score+=2;

    if(document.getElementById("adx").value==="Yes")
        score+=2;

    if(document.getElementById("volume").value==="Yes")
        score+=2;

    return score;

}



//=====================================================
// CALCULATE OPTION DATA
//=====================================================

function calculateOptionScores(){

    scores.pcr=scorePCR(num("pcr"));

    const distance=calculateDistance();

    scores.maxPain=scoreMaxPain(distance);

}



//=====================================================
// CALCULATE VIX
//=====================================================

function calculateVIXScore(){

    scores.vix=scoreVIX(num("vix"));

}



//=====================================================
// MARKET EXHAUSTION
//=====================================================

function calculateExhaustion(){

    scores.nifty=scoreNifty(num("niftyMove"));

    const closePos=calculateClosePosition();

    scores.candle=scoreCandle(closePos);

}



//=====================================================
// TECHNICAL
//=====================================================

function calculateTechnical(){

    scores.technical=scoreTechnical();

}



//=====================================================
// TOTAL SCORE
//=====================================================

function calculateTotalScore(){

    calculateFIIScores();

    calculateOptionScores();

    calculateVIXScore();

    calculateExhaustion();

    calculateTechnical();

    scores.total=

        scores.futureAmount+

        scores.futureOI+

        scores.callOI+

        scores.putOI+

        scores.cash+

        scores.pcr+

        scores.maxPain+

        scores.vix+

        scores.nifty+

        scores.candle+

        scores.technical;

}
//=====================================================
// PART 3
// INTERPRETATION ENGINE
// RECOMMENDATION ENGINE
//=====================================================



//=====================================================
// SIGNAL
//=====================================================

function getSignal(score){

    if(score>=85){

        return{
            signal:"🟢 Strong Bullish",
            confidence:"Very High"
        };

    }

    if(score>=70){

        return{
            signal:"🟢 Bullish",
            confidence:"High"
        };

    }

    if(score>=60){

        return{
            signal:"🟢 Mild Bullish",
            confidence:"Medium"
        };

    }

    if(score>=45){

        return{
            signal:"🟡 Neutral / Range",
            confidence:"Low"
        };

    }

    if(score>=30){

        return{
            signal:"🔴 Mild Bearish",
            confidence:"Medium"
        };

    }

    if(score>=15){

        return{
            signal:"🔴 Bearish",
            confidence:"High"
        };

    }

    return{

        signal:"🔴 Strong Bearish",

        confidence:"Very High"

    };

}



//=====================================================
// RECOMMENDATION
//=====================================================

function getRecommendation(score){

    if(score>=85){

        return "Buy ATM/ITM CE, Futures Long";

    }

    if(score>=70){

        return "Buy CE on dips / Bull Call Spread";

    }

    if(score>=60){

        return "Wait for breakout, then Buy CE";

    }

    if(score>=45){

        return "Avoid directional trades. Consider option selling if suitable.";

    }

    if(score>=30){

        return "Wait for breakdown, then Buy PE";

    }

    if(score>=15){

        return "Buy PE on rallies / Bear Put Spread";

    }

    return "Buy ATM/ITM PE, Futures Short";

}



//=====================================================
// PROGRESS BAR COLOR
//=====================================================

function progressColor(score){

    const bar=document.getElementById("progressBar");

    if(score>=70){

        bar.style.background="linear-gradient(90deg,#22c55e,#16a34a)";

        return;

    }

    if(score>=45){

        bar.style.background="linear-gradient(90deg,#facc15,#f59e0b)";

        return;

    }

    bar.style.background="linear-gradient(90deg,#ef4444,#dc2626)";

}



//=====================================================
// SCORE COLOR
//=====================================================

function scoreClass(score){

    if(score>=70)

        return "green";

    if(score>=45)

        return "yellow";

    return "red";

}



//=====================================================
// UPDATE RESULT CARD
//=====================================================

function updateResult(){

    const score=scores.total;

    const result=getSignal(score);

    document.getElementById("finalScore").innerHTML=score;

    document.getElementById("signal").innerHTML=result.signal;

    document.getElementById("confidence").innerHTML=result.confidence;

    document.getElementById("recommendation").innerHTML=getRecommendation(score);

    document.getElementById("progressBar").style.width=score+"%";

    progressColor(score);

    const scoreBox=document.getElementById("finalScore");

    scoreBox.classList.remove("green","yellow","red");

    scoreBox.classList.add(scoreClass(score));

}



//=====================================================
// ANIMATED COUNTER
//=====================================================

function animateScore(finalScore){

    let current=0;

    const element=document.getElementById("finalScore");

    const timer=setInterval(function(){

        current++;

        element.innerHTML=current;

        if(current>=finalScore){

            clearInterval(timer);

        }

    },15);

}



//=====================================================
// MAIN CALCULATOR
//=====================================================

function calculatePrediction(){

    calculateTotalScore();

    animateScore(scores.total);

    updateResult();

    updateBreakdown();

}
//=====================================================
// PART 4
// BREAKDOWN TABLE
// BUTTON EVENTS
// FINAL INITIALIZATION
//=====================================================



//=====================================================
// BREAKDOWN TABLE
//=====================================================

function updateBreakdown(){

    const tbody=document.getElementById("breakdown");

    tbody.innerHTML="";

    // ===========================
    // SECTION TOTALS
    // ===========================

    const fii=

        scores.futureAmount+
        scores.futureOI+
        scores.callOI+
        scores.putOI+
        scores.cash;

    const options=

        scores.pcr+
        scores.maxPain+
        scores.vix;

    const exhaustion=

        scores.nifty+
        scores.candle;

    const technical=

        scores.technical;

    const rows=[

        [
            "🏦 FII Institutional Positioning",
            fii,
            "/60"
        ],

        [
            "📊 Options Structure",
            options,
            "/15"
        ],

        [
            "📉 Price Exhaustion",
            exhaustion,
            "/15"
        ],

        [
            "📈 Technical Filters",
            technical,
            "/10"
        ],

        [
            "<strong>⭐ TOTAL SCORE</strong>",
            scores.total,
            "/100"
        ]

    ];



    rows.forEach(function(item){

        const tr=document.createElement("tr");

        const td1=document.createElement("td");

        td1.innerHTML=item[0];

        const td2=document.createElement("td");

        td2.innerHTML=item[1]+" "+item[2];

        if(item[1]>=0){

            td2.style.color="#22c55e";

        }

        if(item[1]<0){

            td2.style.color="#ef4444";

        }

        if(item[2]=="/100"){

            td2.style.fontWeight="700";

            td2.style.fontSize="22px";

            td1.style.fontWeight="700";

        }

        tr.appendChild(td1);

        tr.appendChild(td2);

        tbody.appendChild(tr);

    });

}



//=====================================================
// VALIDATION
//=====================================================

function validateInputs(){

    const inputs=document.querySelectorAll("input[type='number']");

    for(let input of inputs){

        if(input.value===""){

            input.value=0;

        }

    }

}



//=====================================================
// RESET RESULT
//=====================================================

function resetResult(){

    document.getElementById("finalScore").innerHTML="0";

    document.getElementById("signal").innerHTML="Waiting...";

    document.getElementById("confidence").innerHTML="-";

    document.getElementById("recommendation").innerHTML="Enter values and press Calculate";

    document.getElementById("progressBar").style.width="0%";

    document.getElementById("breakdown").innerHTML="";

}



//=====================================================
// CALCULATE BUTTON
//=====================================================

document.getElementById("calculateBtn").addEventListener("click",function(){

    validateInputs();

    calculatePrediction();

});



//=====================================================
// ENTER KEY SUPPORT
//=====================================================

document.querySelectorAll("input").forEach(function(input){

    input.addEventListener("keypress",function(e){

        if(e.key==="Enter"){

            validateInputs();

            calculatePrediction();

        }

    });

});



//=====================================================
// AUTO UPDATE DISTANCE
//=====================================================

document.getElementById("spot").addEventListener("keyup",calculateDistance);
document.getElementById("maxPain").addEventListener("keyup",calculateDistance);



//=====================================================
// AUTO UPDATE CANDLE
//=====================================================

document.getElementById("high").addEventListener("keyup",calculateClosePosition);
document.getElementById("low").addEventListener("keyup",calculateClosePosition);
document.getElementById("close").addEventListener("keyup",calculateClosePosition);



//=====================================================
// RESET BUTTON (Optional)
//=====================================================

// If later you add:
//
// <button id="resetBtn">Reset</button>
//
// It will automatically work.
//

const resetBtn=document.getElementById("resetBtn");

if(resetBtn){

    resetBtn.addEventListener("click",function(){

        document.querySelectorAll("input").forEach(function(input){

            input.value="";

        });

        document.querySelectorAll("select").forEach(function(select){

            select.selectedIndex=0;

        });

        resetResult();

    });

}



//=====================================================
// INITIAL LOAD
//=====================================================

resetResult();

console.log("Market Prediction Calculator Loaded Successfully.");