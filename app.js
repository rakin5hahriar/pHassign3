var jobs = [
    {
        id: 1,
        company: "bKash",
        role: "Frontend Developer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        salary: "BDT 60,000 - 80,000",
        status: "notapplied",
        desc: "working on the bkash app ui and web dashboard. mobile financial service so lots of payment flow screens"
    },
    {
        id: 2,
        company: "Pathao",
        role: "React Developer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        salary: "BDT 55,000 - 75,000",
        status: "notapplied",
        desc: "building rider and customer facing interfaces for the pathao app. they also do food delivery now so new features all the time"
    },
    {
      id: 3,
      company: "Chaldal",
      role: "UI Engineer",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      salary: "BDT 50,000 - 70,000",
      status: "notapplied",
      desc: "online grocery platform, working on product listing and checkout pages. quite fast delivery so the ui has to be smooth"
    },
    {
        id: 4,
        company: "Shohoz",
        role: "Web Developer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        salary: "BDT 45,000 - 65,000",
        status: "notapplied",
        desc: "bus and ride ticketing platform. working on booking flow and seat selection ui which is actually interesting to build"
    },
    {
        id: 5,
        company: "10 Minute School",
        role: "Frontend Engineer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        salary: "BDT 50,000 - 68,000",
        status: "notapplied",
        desc: "biggest edtech platform in bangladesh. building course pages and live class interfaces. good mission and young team"
    },
    {
      id: 6,
      company: "Shikho",
      role: "JavaScript Developer",
      location: "Dhaka, Bangladesh",
      type: "Full-time",
      salary: "BDT 48,000 - 65,000",
      status: "notapplied",
      desc: "another edtech company focused on ssc and hsc students. smaller team than 10ms so you get to own more of the product"
    },
    {
        id: 7,
        company: "SELISE",
        role: "Software Engineer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        salary: "BDT 70,000 - 95,000",
        status: "notapplied",
        desc: "swiss software company with dhaka office. they do enterprise software. good pay and structured career growth"
    },
    {
        id: 8,
        company: "Kona Software",
        role: "UI Developer",
        location: "Dhaka, Bangladesh",
        type: "Full-time",
        salary: "BDT 45,000 - 60,000",
        status: "notapplied",
        desc: "telecom and fintech solutions company. been around a while and have clients all over asia. stable job good benefits"
    }
];

var curTab = "all";

function render(){
    var lst = document.getElementById("jList");
    var emp = document.getElementById("eBox");
    var cntEl = document.getElementById("shwNum");

    lst.innerHTML = "";

    // go through all jobs and pick ones matching the tab
    var vis = [];
    for(var i = 0; i < jobs.length; i++){
        var j = jobs[i];
        if(curTab == "all"){
            vis.push(j);
        } else if(curTab == "interview" && j.status == "interview"){
                vis.push(j);
        } else if(curTab == "rejected" && j.status == "rejected"){
            vis.push(j);
        }
    }

    cntEl.textContent = vis.length;

    if(vis.length == 0){
        emp.style.display = "block";
        lst.style.display = "none";
        return;
    }

    emp.style.display = "none";
    lst.style.display = "flex";

    for(var k = 0; k < vis.length; k++){
        var job = vis[k];

        // had to use two separate ifs here, else-if was causing a bug before
        var bCls = "notapplied";
        var bTxt = "Not Applied";
        if(job.status == "interview"){ bCls = "interview"; bTxt = "Interview"; }
        if(job.status == "rejected"){ bCls = "rejected"; bTxt = "Rejected"; }

        var infoRow = '<span>' + job.location + '</span><span>' + job.type + '</span><span>' + job.salary + '</span>';

        var card = '<div class="j-card">';
        card = card + '<button class="del-btn" onclick="delJob(' + job.id + ')">&#x2715;</button>';
        card = card + '<p class="co-nm">' + job.company + '</p>';
        card = card + '<p class="j-role">' + job.role + '</p>';
        card = card + '<div class="j-inf">' + infoRow + '</div>';
        card = card + '<span class="s-bdg ' + bCls + '">' + bTxt + '</span>';
        card = card + '<p class="j-dsc">' + job.desc + '</p>';
        card = card + '<div class="act-btn">';
        card = card + '<button class="iv-btn" onclick="mkIv(' + job.id + ')">Interview</button>';
        card = card + '<button class="rj-btn" onclick="mkRj(' + job.id + ')">Rejected</button>';
        card = card + '</div></div>';

        lst.innerHTML = lst.innerHTML + card;
    }
}

// this updates the numbers shown in the top 3 boxes
function updDash(){
    var iv = 0;
    var rj = 0;
    var n = 0;

    while(n < jobs.length){
        if(jobs[n].status == "interview") iv++;
        if(jobs[n].status == "rejected") rj++;
        n++;
    }

    document.getElementById("totNum").textContent = jobs.length;
        document.getElementById("ivNum").textContent = iv;
    document.getElementById("rjNum").textContent = rj;
}

function swTab(tName, btn){
    curTab = tName;
    var allBtns = document.querySelectorAll(".t-btn");
    // remove active from every button then add it to clicked one
    for(var i = 0; i < allBtns.length; i++){
        allBtns[i].classList.remove("active");
    }
    btn.classList.add("active");
    render();
}

function mkIv(id){
    // find by index then update status - tried doing it in one line but kept breaking
    var idx = -1;
    for(var i = 0; i < jobs.length; i++){
        if(jobs[i].id == id){
            idx = i;
            break;
        }
    }
    if(idx == -1) return;
    jobs[idx].status = "interview";
    render();
    updDash();
}

function mkRj(id){
    for(var i = 0; i < jobs.length; i++){
        if(jobs[i].id != id) continue;
        jobs[i].status = "rejected";
        break;
    }
    render();
    updDash();
}

function delJob(id){
    console.log("del:", id);
    var tmp = [];
    for(var i = 0; i < jobs.length; i++){
        if(jobs[i].id != id){
            tmp.push(jobs[i]);
        }
    }
    jobs = tmp;
    updDash();
    render();
}

updDash();
render();
