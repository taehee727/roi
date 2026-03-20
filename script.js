function changeTeam() {
    const dept = document.getElementById('dept-select'); 
    const team = document.getElementById('team-select');
    const isComparePage = window.location.pathname.includes('compare.html');

    if (isComparePage) return; 

    const selectedValue = dept.value;
    team.innerHTML = "";

    if (selectedValue === "전사") {
        team.disabled = true;
        team.innerHTML = "<option>전사</option>";
    } 
    else if (selectedValue === "솔루션") {
        team.disabled = false;
        team.innerHTML = `
            <option value="all">사업부 전체</option>
            <option>개발 1팀</option>
            <option>개발 2팀</option>
            <option>유지보수팀</option>
            <option>RPA 포탈팀</option>
        `;
    } 
    else if (selectedValue === "iot") { 
        team.disabled = false;
        team.innerHTML = `
            <option value="all">사업부 전체</option>
            <option>개발 3팀</option>
            <option>제조AI 연구소</option>
            <option>DA팀</option>
            <option>F/A팀</option>
            <option>디자인팀</option>
        `;
    }
}

function loadData() {
    const dept = document.getElementById("dept-select").value;
    const team = document.getElementById("team-select").value;
    const key = dept + "_" + team;
    const saved = localStorage.getItem(key);

    const myengs = document.getElementsByClassName("myeng");
    const wons = document.getElementsByClassName("won");

    if (myengs.length > 0) {
        if (saved) {
            const data = JSON.parse(saved);
            myengs[0].value = data.isa.count;
            wons[0].value = data.isa.pay;
            myengs[1].value = data.susuk.count;
            wons[1].value = data.susuk.pay;
            myengs[2].value = data.junmoon.count;
            wons[2].value = data.junmoon.pay;
            myengs[3].value = data.chakim.count;
            wons[3].value = data.chakim.pay;
            myengs[4].value = data.yungoo.count;
            wons[4].value = data.yungoo.pay;
        } else {
            for (let i = 0; i < myengs.length; i++) {
                myengs[i].value = "";
                wons[i].value = "";
            }
        }
    }

    const financeKey = dept + "_" + team + "_finance";
    const savedFinance = localStorage.getItem(financeKey);
    const costs = document.getElementsByClassName("monthlycost");

    if (costs.length > 0) {
        if (savedFinance) {
            const data = JSON.parse(savedFinance);
            costs[0].value = data.operating;
            costs[1].value = data.revenue;
        } else {
            for (let i = 0; i < costs.length; i++) {
                costs[i].value = "";
            }
        }
    }
}


const updateBtn = document.getElementById("updateinfo");
if (updateBtn) { 
    updateBtn.onclick = function () {
        const dept = document.getElementById("dept-select").value;
        const team = document.getElementById("team-select").value;
        const key = dept + "_" + team; 
        const myengs = document.getElementsByClassName("myeng");
        const wons = document.getElementsByClassName("won");
        const data = {
            isa: { count: myengs[0].value, pay: wons[0].value },
            susuk: { count: myengs[1].value, pay: wons[1].value },
            junmoon: { count: myengs[2].value, pay: wons[2].value },
            chakim: { count: myengs[3].value, pay: wons[3].value },
            yungoo: { count: myengs[4].value, pay: wons[4].value }
        };
        localStorage.setItem(key, JSON.stringify(data));
        alert("정보 수정 완료");
        loadData();
    };
}


const updateDataBtn = document.getElementById("updatedata");
if (updateDataBtn) {
    updateDataBtn.onclick = function () {
        const dept = document.getElementById("dept-select").value;
        const team = document.getElementById("team-select").value;
        const key = dept + "_" + team + "_finance"; 
        const costs = document.getElementsByClassName("monthlycost");
        const data = {
            operating: costs[0].value,
            revenue: costs[1].value
        };
        localStorage.setItem(key, JSON.stringify(data));
        alert("데이터 저장 완료");
        loadData();
    };
}

document.getElementById("dept-select").onchange = function () {
    changeTeam(); 
   
};
document.getElementById("team-select").onchange = function () {
    
};

window.onload = function() {
    
    changeTeam();
    
    const infoBtn = document.getElementById("insight-start");
    if (infoBtn) {
        infoBtn.click(); 
    }
};

const infoBtn = document.getElementById("insight-start");
infoBtn.onclick = function() {
    const dept = document.getElementById("dept-select").value;
    const team = document.getElementById("team-select").value;

    loadData();

    const analysisResultView = document.getElementById("ingunbe-value");
    if (analysisResultView) { 
        let totalIngunbe = 0;
        let totalOpex = 0;
        let totalRevenue = 0;

   
        if (dept === "전사" || team === "all") {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                
          
                const isTargetDept = (dept === "전사") || key.startsWith(dept + "_");

                if (isTargetDept) {
                    const data = JSON.parse(localStorage.getItem(key));
                    
                    if (key.includes("_finance")) {
                        totalOpex += Number(data.operating || 0);
                        totalRevenue += Number(data.revenue || 0);
                    } else {
                        totalIngunbe += 
                            (Number(data.isa.count || 0) * Number(data.isa.pay || 0)) +
                            (Number(data.susuk.count || 0) * Number(data.susuk.pay || 0)) +
                            (Number(data.junmoon.count || 0) * Number(data.junmoon.pay || 0)) +
                            (Number(data.chakim.count || 0) * Number(data.chakim.pay || 0)) +
                            (Number(data.yungoo.count || 0) * Number(data.yungoo.pay || 0));
                    }
                }
            }
        } else {
    
            const personData = JSON.parse(localStorage.getItem(dept + "_" + team));
            const financeData = JSON.parse(localStorage.getItem(dept + "_" + team + "_finance"));

            if (!personData || !financeData) {
                alert("해당 팀의 저장된 정보가 없습니다. 먼저 저장해주세요.");
                return;
            }

            totalIngunbe = 
                (Number(personData.isa.count || 0) * Number(personData.isa.pay || 0)) +
                (Number(personData.susuk.count || 0) * Number(personData.susuk.pay || 0)) +
                (Number(personData.junmoon.count || 0) * Number(personData.junmoon.pay || 0)) +
                (Number(personData.chakim.count || 0) * Number(personData.chakim.pay || 0)) +
                (Number(personData.yungoo.count || 0) * Number(personData.yungoo.pay || 0));

            totalOpex = Number(financeData.operating || 0);
            totalRevenue = Number(financeData.revenue || 0);
        }

        const totalSpending = totalIngunbe + totalOpex;
        let roi = 0;
        if (totalSpending !== 0) roi = ((totalRevenue - totalSpending) / totalSpending) * 100;

        document.getElementById("ingunbe-value").innerText = (totalIngunbe / 10000).toLocaleString() + " 만원";
        document.getElementById("unyoung-value").innerText = (totalOpex / 10000).toLocaleString() + " 만원";
        document.getElementById("chong-value").innerText = (totalSpending / 10000).toLocaleString() + " 만원";
        document.getElementById("maechul-value").innerText = (totalRevenue / 10000).toLocaleString() + " 만원";
        document.getElementById("roi-value").innerText = roi.toFixed(2) + " %";
        






        
        const barCtx = document.getElementById('barChart').getContext('2d');
        const roiCtx = document.getElementById('roiChart').getContext('2d');

        if (window.myBar) window.myBar.destroy();
        if (window.myRoi) window.myRoi.destroy();

        window.myBar = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['인건비', '운영비', '총 지출', '매출'],
                datasets: [{
                    label: '금액(만원)',
                    data: [
                        totalIngunbe / 10000, 
                        totalOpex / 10000, 
                        totalSpending / 10000,
                        totalRevenue / 10000
                    ],
                    backgroundColor: ['#c8caca', '#898989', '#ea4747', '#3556fc'], 
                    borderRadius: 5
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                // plugins: { legend: { display: false } } 
            }
        });


window.myRoi = new Chart(roiCtx, {
    type: 'doughnut',
    data: {
        datasets: [{
          
            data: [roi > 100 ? 100 : (roi < 0 ? 0 : roi), 100 - (roi > 100 ? 100 : (roi < 0 ? 0 : roi))],
            backgroundColor: [roi >= 0 ? '#4BC140' : '#FF6384', '#E0E0E0'], 
            borderWidth: 0
        }]
    },
    options: { 
        cutout: '80%', 
        responsive: true, 
        maintainAspectRatio: false,
        plugins: { tooltip: { enabled: false } }
    }
});

document.getElementById('roi-text').innerText = roi.toFixed(2) + "%";

    }
};





