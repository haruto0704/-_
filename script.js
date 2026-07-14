const list=document.getElementById("list");

let data=JSON.parse(localStorage.getItem("attendance"))||[];

show();

setInterval(clock,1000);

clock();

today();

function today(){

const d=new Date();

document.getElementById("today").innerHTML=

d.getFullYear()+"年"+

(d.getMonth()+1)+"月"+

d.getDate()+"日";

}

function clock(){

const d=new Date();

document.getElementById("clock").innerHTML=

d.toLocaleTimeString();

}

function attendance(){

    const number = document.getElementById("number").value.trim();
    const name = document.getElementById("name").value.trim();

    if(number == "" || name == ""){
        alert("出席番号と名前を入力してください");
        return;
    }

    const now = new Date();

    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    // 遅刻判定（9:20まで出席）
    let status = "出席";

    const hour = now.getHours();
    const minute = now.getMinutes();

    if (hour > 8 || (hour === 9 && minute > 20)) {
        status = "遅刻";
    }

    data.push({
        number: number,
        name: name,
        date: date,
        time: time,
        status: status
    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(data)
    );

    document.getElementById("number").value = "";
    document.getElementById("name").value = "";

    show();
}

function show(){

    list.innerHTML = "";

    // 出席番号の昇順に並べ替え
    data.sort((a, b) => Number(a.number) - Number(b.number));

    data.forEach((x, i) => {

        list.innerHTML += `
        <tr>
            <td>${x.number}</td>
            <td>${x.name}</td>
            <td>${x.date}</td>
            <td>${x.time}</td>
            <td class="${x.status === '遅刻' ? 'late' : 'present'}">
                ${x.status}
            </td>
            <td>
                <button class="delete" onclick="remove(${i})">
                    削除
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("count").textContent = data.length;

    // 遅刻人数を数える
    const lateCount = data.filter(x => x.status === "遅刻").length;

    // 画面に表示
    document.getElementById("lateCount").textContent = lateCount;
}

function remove(i){

if(confirm("削除しますか？")){

data.splice(i,1);

localStorage.setItem(

"attendance",

JSON.stringify(data)

);

show();

}

}

function deleteAll(){

if(confirm("全部削除しますか？")){

data=[];

localStorage.removeItem("attendance");

show();

}

}

function downloadCSV(){

    const exportData = [...data].sort(
    (a, b) => Number(a.number) - Number(b.number)
    );

    csv += `"${x.number}","${x.name}","${x.date}","${x.time}","${x.status}"\n`;

    exportData.forEach(x => {
    csv += `"${x.number}","${x.name}","${x.date}","${x.time}"\n`;
    });

    // UTF-8 BOMを付ける
    const bom = "\uFEFF";

    const blob = new Blob(
        [bom + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "出席一覧.csv";
    a.click();

    URL.revokeObjectURL(url);
}

function showHistory(){

    const tbody = document.getElementById("historyList");

    if(!tbody) return;

    tbody.innerHTML = "";

    const history = [...data].sort(
        (a,b)=>Number(a.number)-Number(b.number)
    );

    history.forEach(x=>{

        tbody.innerHTML += `
        <tr>
            <td>${x.number}</td>
            <td>${x.name}</td>
            <td>${x.date}</td>
            <td>${x.time}</td>
        </tr>
        `;

    });

}