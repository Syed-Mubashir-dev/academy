

function getfulldata () {
  let name = document.getElementById('name').value
  let fname = document.getElementById('fname').value
  let acadmey = document.getElementById('acadmey').value
  let age = document.getElementById('age').value

  if(name === ""|| fname === "" || acadmey === "" || age === ""){
    alert("Please Fill")
  }else{
    let getfulldata = db.collection("UserFullData").doc();

    let obj = {
      yourname: name,
      yourfname: fname,
      Academy: acadmey ,
      Age: age,
      date: Date(),
    };
    getfulldata.set(obj);
    alert("Data saved");
  }
}