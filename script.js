// Compact pay scale data as an array [start, increment, max] per BPS per year
const payScaleData = {
    years: [1987, 1991, 1994, 2001, 2005, 2007, 2008, 2011, 2015, 2016, 2017, 2022],
    scales: [
        [[600,13,860],[625,16,945],[650,19,1030],[675,22,1115],[700,25,1200],[725,28,1285],[750,31,1370],[790,34,1470],[830,38,1590],[870,42,1710],[910,46,1830],[970,52,2010],[1035,58,2195],[1100,64,2380],[1165,71,2585],[1350,105,2925],[2065,155,3925],[2710,195,4660],[4130,205,5770],[4900,235,6780],[5420,290,7740],[5800,325,8400]],
        [[920,26,1310],[945,32,1425],[975,37,1530],[1005,43,1650],[1035,49,1770],[1065,54,1875],[1095,60,1995],[1140,65,2115],[1185,72,2265],[1230,79,2415],[1275,86,2565],[1355,96,2765],[1440,107,3045],[1530,119,3315],[1620,131,3585],[1875,146,4065],[2870,215,5450],[3765,271,6475],[5740,285,8590],[6810,325,10060],[7535,405,11585],[8075,450,12575]],
        [[1245,35,1770],[1275,44,1935],[1320,50,2070],[1360,58,2230],[1400,66,2390],[1440,73,2535],[1480,81,2695],[1540,88,2860],[1605,97,3060],[1660,107,3265],[1725,116,3465],[1830,130,3780],[1950,144,4110],[2065,161,4480],[2190,177,4845],[2535,197,5490],[3880,290,7360],[5085,366,8745],[7750,385,11600],[9195,440,13595],[10190,545,15640],[10900,610,17000]],
        [[1870,55,3520],[1915,65,3865],[1980,75,4230],[2040,85,4590],[2100,100,5100],[2160,110,5460],[2220,120,5820],[2310,130,6210],[2410,145,6760],[2490,160,7290],[2590,175,7840],[2745,195,8595],[2925,215,9375],[3100,240,10300],[3285,265,11235],[3805,295,12655],[6210,465,15510],[8135,585,19835],[12400,615,24700],[14710,950,28010],[16305,1070,31285],[17440,1250,34940]],
        [[2150,65,4100],[2200,75,4450],[2275,85,4825],[2345,100,5345],[2415,115,5865],[2485,125,6235],[2555,140,6755],[2655,150,7165],[2770,165,7720],[2865,185,8415],[2980,200,8980],[3155,225,9905],[3365,245,10715],[3565,275,11815],[3780,305,12930],[4375,340,14575],[7140,535,17840],[9355,675,22855],[14260,705,28360],[16915,1095,32245],[18750,1230,35970],[20055,1440,40215]],
        [[2475,75,4725],[2530,85,5080],[2615,100,5615],[2700,115,6150],[2780,135,6830],[2860,145,7210],[2940,160,7740],[3055,175,8305],[3185,190,8885],[3295,215,9745],[3430,230,10330],[3630,260,11430],[3870,285,12420],[4100,315,13550],[4350,350,14850],[5050,390,16750],[8210,615,20510],[10760,775,26260],[16400,810,32600],[19455,1260,37095],[21565,1415,41375],[23065,1655,46235]],
        [[2970,90,5670],[3035,100,6035],[3140,120,6740],[3240,140,7440],[3340,160,8140],[3430,175,8680],[3530,190,9230],[3665,210,9965],[3820,230,10720],[3955,260,11755],[4115,275,12365],[4355,310,13655],[4645,340,14845],[4920,380,16320],[5220,420,17820],[6060,470,20160],[9850,740,24850],[12910,930,31510],[19680,970,39080],[23345,1510,44485],[25880,1700,49680],[27680,1985,55470]],
        [[4800,150,9300],[4900,170,10000],[5050,200,11050],[5200,230,12100],[5400,260,13200],[5600,290,14300],[5800,320,15400],[6000,350,16500],[6200,380,17600],[6400,420,19000],[6600,460,20400],[7000,500,22000],[7500,550,24000],[8000,610,26300],[8500,700,29500],[10000,800,34000],[16000,1200,40000],[20000,1500,50000],[31000,1600,63000],[36000,2350,68900],[40000,2600,76400],[43000,3050,85700]],
        [[6210,195,12060],[6335,220,12936],[6535,260,14335],[6730,300,15730],[6985,340,17185],[7235,375,18485],[7490,415,19940],[7750,455,21400],[8015,495,22865],[8275,545,24595],[8540,595,26390],[9055,650,28555],[9700,715,31150],[10340,790,34040],[10985,905,38135],[12910,1035,43960],[20680,1555,51780],[25940,1950,64940],[40155,2075,81655],[46705,3050,89405],[51888,3375,99135],[55755,3960,111195]],
        [[7640,240,14840],[7790,275,16040],[8040,325,17790],[8280,370,19380],[8590,420,21190],[8900,470,23000],[9220,510,24520],[9540,560,26340],[9860,610,28160],[10180,670,30280],[10510,740,32710],[11140,800,35140],[11930,880,38330],[12720,980,42120],[13510,1120,47110],[15880,1280,54280],[25440,1930,64040],[31890,2400,79890],[49370,2560,100570],[57410,3750,109910],[63780,4150,121880],[68540,4870,136720]],
        [[9130,290,17830],[9310,330,19210],[9610,390,21310],[9900,440,23100],[10260,500,25260],[10620,560,27420],[10990,610,29290],[11380,670,31480],[11770,730,33670],[12160,800,36160],[12570,880,38970],[13320,960,42120],[14260,1050,45760],[15180,1170,50280],[16120,1330,56020],[18910,1520,64510],[30370,2300,76370],[38350,2870,95750],[59210,3050,120210],[69090,4510,132230],[76720,5000,146720],[82380,5870,164560]],
        [[13550,430,26450],[13820,490,28520],[14260,580,31660],[14690,660,34490],[15230,750,37730],[15760,840,40960],[16310,910,43610],[16890,1000,46890],[17470,1090,50170],[18050,1190,53750],[18650,1310,57950],[19770,1430,62670],[21160,1560,67960],[22530,1740,74730],[23920,1980,83320],[28070,2260,95870],[45070,3420,113470],[56880,4260,142080],[87840,4530,178440],[102470,6690,196130],[113790,7420,217670],[122190,8710,244130]]
    ]
};

// Convert array data to payScales object
const payScales = payScaleData.years.reduce((acc, year, idx) => {
    acc[year] = {};
    payScaleData.scales[idx].forEach(([start, increment, max], bpsIdx) => {
        acc[year][bpsIdx + 1] = { start, increment, max };
    });
    return acc;
}, {});

let selectedAction = 'increment';

function updateScaleRange() {
    const bps = document.getElementById('bps').value;
    const year = document.getElementById('year').value;
    const scale = payScales[year][bps];
    const runningPayInput = document.getElementById('runningPay');
    runningPayInput.placeholder = `e.g., ${scale.start} - ${scale.max}`;
}

function selectAction(action) {
    selectedAction = action;
    document.querySelectorAll('.action-button').forEach(button => {
        button.classList.remove('active');
    });
    document.querySelector(`.action-button[data-action="${action}"]`).classList.add('active');
    toggleInputs();
}

function toggleInputs() {
    document.getElementById('newBpsDropdown').style.display = selectedAction === 'upgrade' ? 'block' : 'none';
}

function isValidPay(scale, pay) {
    const diff = pay - scale.start;
    const incrementCount = diff / scale.increment;
    return Number.isInteger(incrementCount) && incrementCount >= 0 && incrementCount <= 30;
}

function usePay(newPay) {
    document.getElementById('runningPay').value = newPay;
}

function calculatePay() {
    const bps = document.getElementById('bps').value;
    const year = document.getElementById('year').value;
    const runningPay = parseInt(document.getElementById('runningPay').value) || 0;
    const scale = payScales[year][bps];
    let result = '';

    if (!isValidPay(scale, runningPay)) {
        result = `<div class="result-line error-message">${year}, <span class="bps">BPS-${bps}</span> (<span class="pay-scale">${scale.start}-${scale.increment}-${scale.max}</span>) does not contain this basic pay</div>`;
        document.getElementById('result').innerHTML = result;
        return;
    }

    const currentScaleText = `${year}, <span class="bps">BPS-${bps}</span> (${scale.start}-${scale.increment}-${scale.max}), P. Basic Pay: <span>Rs. ${runningPay.toLocaleString()}</span>`;
    let nextScaleText = '';
    let stageText = '';
    let personalPayText = '';
    let newPayValue = 0;

    if (selectedAction === 'increment') {
        const newPay = runningPay + scale.increment;
        const stage = Math.floor((runningPay - scale.start) / scale.increment) + 1;
        if (newPay > scale.max) {
            const personalPay = newPay - scale.max;
            newPayValue = scale.max;
            nextScaleText = `${year}, <span class="bps">BPS-${bps}</span> (${scale.start}-${scale.increment}-${scale.max}), C. Basic Pay: <span class="current-pay">Rs. ${scale.max.toLocaleString()} <button class="use-pay-btn" onclick="usePay(${scale.max})">Use</button></span>`;
            personalPayText = `Personal Pay: <span>Rs. ${personalPay.toLocaleString()}</span>`;
        } else {
            newPayValue = newPay;
            nextScaleText = `${year}, <span class="bps">BPS-${bps}</span> (${scale.start}-${scale.increment}-${scale.max}), C. Basic Pay: <span class="current-pay">Rs. ${newPay.toLocaleString()} <button class="use-pay-btn" onclick="usePay(${newPay})">Use</button></span>`;
        }
        stageText = `Increment Stage: ${stage}`;
    } else if (selectedAction === 'revise') {
        const nextYearOptions = Object.keys(payScales).sort();
        const currentIndex = nextYearOptions.indexOf(year);
        const nextYear = currentIndex < nextYearOptions.length - 1 ? nextYearOptions[currentIndex + 1] : year;
        const increments = Math.floor((runningPay - scale.start) / scale.increment);
        const newScale = payScales[nextYear][bps];
        const newPay = newScale.start + (newScale.increment * increments);
        newPayValue = Math.min(newPay, newScale.max);
        nextScaleText = `${nextYear}, <span class="bps">BPS-${bps}</span> (${newScale.start}-${newScale.increment}-${newScale.max}),   C. Basic Pay: <span class="current-pay">Rs. ${newPayValue.toLocaleString()} <button class="use-pay-btn" onclick="usePay(${newPayValue})">Use</button></span>`;
        stageText = `Increment Stage: ${increments}`;
    } else if (selectedAction === 'upgrade') {
        const newBps = document.getElementById('newBps').value;
        const newScale = payScales[year][newBps];
        let newPay = newScale.start;
        while (newPay <= runningPay && newPay < newScale.max) {
            newPay += newScale.increment;
        }
        const increments = Math.floor((newPay - newScale.start) / newScale.increment);
        newPayValue = newPay;
        nextScaleText = `${year}, <span class="bps">BPS-${newBps}</span> (${newScale.start}-${newScale.increment}-${newScale.max}),   C. Basic Pay: <span class="current-pay">Rs. ${newPay.toLocaleString()} <button class="use-pay-btn" onclick="usePay(${newPay})">Use</button></span>`;
        stageText = `Increment Stage: ${increments}`;
    }

    result = `<div class="result-line">${currentScaleText}</div>` +
             `<div class="result-line">${nextScaleText}</div>` +
             `<div class="result-line">${stageText}</div>`;
    if (personalPayText) {
        result += `<div class="result-line">${personalPayText}</div>`;
    }

    document.getElementById('result').innerHTML = result;
}

// Initialize with default action
selectAction('increment');
updateScaleRange();