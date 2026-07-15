
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
   import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc,
    getDoc, updateDoc


   } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAEqCPwocBvlN4hshSbrcQvyKAXu783BEM",
    authDomain: "myweb-93760.firebaseapp.com",
    projectId: "myweb-93760",
    storageBucket: "myweb-93760.firebasestorage.app",
    messagingSenderId: "514587882381",
    appId: "1:514587882381:web:5f5ef49a1c5c8ed60b03c4",
    measurementId: "G-9CCZKKTV9W"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getFirestore(app);
  const notif = document.querySelector(".notify");
  
//   create data
async function addData() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const refDoc = await addDoc(collection(db, "smit"), {
        name: name,
        email: email
    });
    // console.log("Document written with ID: ", refDoc.id);

    notif.innerHTML = `Data added ${refDoc.id} successfully!`;
    notif.classList.add("show");
}
let submit = document.getElementById("add_data");
submit.addEventListener("click", addData);

// read all data
async function getData() {
  
  const getuser = await getDocs(collection(db,"smit"));
  let html = '';
  getuser.forEach((doc) => {
    let data = doc.data();
html += `<tr> 
<td>${data.name} </td>
<td>${data.email} </td>
   
<td><button class="delete-btn" onclick="deleteData('${doc.id}')"> Delete </button> </td> 
<td><button class="edit-btn" onclick="updateData('${doc.id}')"> Update </button> </td> 
</tr>`
  });

  document.querySelector('.table #table').innerHTML= html
}
getData()

// delete data
window.deleteData = async function (id) {
    currentId = id;
    await deleteDoc(doc(db, "smit", id));

    notif.innerHTML = `Data deleted`;
    notif.classList.remove("show")
    setTimeout(() => {
        notif.classList.remove("show");
    }, 1000);
    await getData();
}

// Update data
let currentId = null;

window.updateData = async function (id) {
    const updatedoc = await getDoc(doc(db, "smit", id))
    const data = updatedoc.data();

    // values rewrite
    document.querySelector('#name').value = data.name;
    document.querySelector('#email').value = data.email;

    // button handelling
    let updatebtn = document.querySelector('#update_data');
    updatebtn.classList.remove('hide');
    submit.classList.add('hide');
currentId = id;
    updatebtn.addEventListener('click', async function () {
        let newname = document.querySelector("#name").value
        let newemail = document.querySelector("#email").value

        if (name !== null && newemail !== null) {
            await updateDoc(doc(db, "smit", currentId),{
                name: newname,
                email: newemail
            })
        }
        notif.innerHTML = "Data Updated";
        notif.classList.add('show');
        setTimeout(() => {
            notif.classList.remove("show");
        }, 2000);

        getData();

    })
}

