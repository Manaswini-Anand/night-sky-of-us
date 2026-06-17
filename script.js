const stars = {
1: `Life lo malli second chance dorukutundhi ani eppudu anukoledhu.

Nuvvu malli naa life loki osthav ani kuda anukoledhu.

Kani ochav.

And honestly... thank God for that. ❤️`,

2: `Naa prati pichi maata vinalsina avasaram neeku lekapoyina...

Naa side of the story telusukovalani anukunnav.

Respond avvakapoyina, judge cheyakapoyina...

At least vinnav.

Thank you. ❤️`,

3: `Nuvvu gurthu ochina prati sari,

Nenu miss ayindhi mana memories kaadhu.

Nee care,

Nee eyes lo kanipinche aa affection,

and na meedha neeku unna aa genuine love. ❤️`,

4: `Nee birthday naku inka gurthu undha ani nuvvu shock ayyav kadha...

Of course gurthu undhi bakki.

Konni vishayalu time tho maripothayi.

Kani konni matram eppatiki maravu.

Nee birthday vatilo okati. ❤️`,

5: `Nuvvu first time "Pottoda" ani anagane...

Naku oka second em cheppalo ardham kale.

Lopala matram:

"Ammababoi...

Inka veedu nannu pottoda ane pilustunnadu!" ani full happy ayya.

Aa moment matram special. ❤️`,

6: `May 25th, 2026.

Naa life lo eppatiki marchipoleni rojullo idhi okati.

Endhukante...

Chala years taruvata,

Nuvvu malli naku "I love you" ani cheppav.

Aa moment ni,

Aa feeling ni,

Nenu lifelong gurthu pettukunta. ❤️`,

7: `Appudaina...

Ippudaina...

Naku neelo eppatiki nacche quality okati undhi.

Nannu eppudu navvuthu chudali ani anukuntav.

Nenu kopam lo unna...

Baadha lo unna...

Nee pichi jokes tho navvinchadaniki try chesthav.

Adhi naaku eppatiki chala special. ❤️`,

8: `Bakki...

Naku neelo annitikante ekkuva nacchedhi ento telusa?

Nee daggara nenu feel ayye peace.

Nee pakkana unte nenu feel ayye safety.

Nuvvu pakkana unte,

Naaku emi avvadhu...

Edaina cheyyagalanu ane dhairyam.

You are my biggest support ra bakkoda. ❤️`,

9: `Nee gameplay ki nenu biggest fan ani neeku telusu.

Kani secret cheppana?

Gameplay kanna ekkuva...

Nenu nee smile ki fan.

Nee looks ki fan.

Nee handsomeness ki fan.

Overall ga cheppali ante...

Nenu nee fan girl ni bakki. ❤️🤭`,

10: `Life lo chala kolipoyanu bakki.

Konni intentional ga...

Konni anukokunda.

Kani ninnu dooram cheskovadam matram naa biggest regret.

Netoh gadipina prati moment...

Nee message kosam wait chesina prati nimisham...

Inka inka nannu nee premalo padesthune unnayi.

Anni odhilesi ontariga undham anukunna time lo,

Naa life ki malli dorikina hope nuvvu.

Once again...

Thank you very very much for giving me a chance again. ❤️`
};

let opened = 0;

function showStars() {
document.getElementById("intro").classList.add("hidden");
document.getElementById("starsPage").classList.remove("hidden");
}

function openStar(num) {
const messageBox = document.getElementById("messageBox");

messageBox.innerHTML = stars[num].replace(/\n/g, "<br>");

const btns = document.getElementsByClassName("star");

if (btns[num - 1]) {
btns[num - 1].disabled = true;
}

opened++;

if (opened >= 10) {
document.getElementById("moonSection").classList.remove("hidden");

```
document.getElementById("moonSection").scrollIntoView({
  behavior: "smooth"
});
```

}
}

function showFinalLove() {
document.getElementById("finalLove").classList.remove("hidden");

document.getElementById("lastStarBtn").style.display = "none";

document.getElementById("finalLove").scrollIntoView({
behavior: "smooth"
});
}
