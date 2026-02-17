function storeData(){

let student={
name:document.getElementById("name").value,
roll:document.getElementById("roll").value,
eng:+document.getElementById("eng").value,
math:+document.getElementById("math").value,
phy:+document.getElementById("phy").value,
chem:+document.getElementById("chem").value,
bio:+document.getElementById("bio").value
};

localStorage.setItem("student",JSON.stringify(student));
window.location="result.html";
}


function showResult(){

let data=JSON.parse(localStorage.getItem("student"));

let total=data.eng+data.math+data.phy+data.chem+data.bio;
let percent=(total/500)*100;

let status= percent>=35 ? "PASS " : "FAIL ";

function comment(mark,sub){
if(mark<35)
return sub+" needs improvement <br>";
else if(mark>90)
return sub+" excellent <br>";
else if(mark>70)
return sub+" good <br>";
else
return sub+" average <br>";
}

let feedback=
comment(data.eng,"English")+
comment(data.math,"Maths")+
comment(data.phy,"Physics")+
comment(data.chem,"Chemistry")+
comment(data.bio,"Biology");

document.getElementById("output").innerHTML=`
Name: ${data.name}<br>
Roll: ${data.roll}<br><br>
Percentage: ${percent.toFixed(2)}%<br>
Result: ${status}<br><br>
<b>Subject Feedback</b><br>
${feedback}
`;
}
