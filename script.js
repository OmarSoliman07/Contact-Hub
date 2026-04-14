var modal = new bootstrap.Modal(document.getElementById("staticBackdrop"));
var userName = document.getElementById("userName");
var userNumber = document.getElementById("userNumber");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var userType = document.getElementById("userType");
var notes = document.getElementById("notes");
var favoriteCheck = document.getElementById("favoriteCheck");
var emergencyCheck = document.getElementById("emergencyCheck");
var saveBtn = document.getElementById("saveBtn");
var updateBtn = document.getElementById("updateBtn");

var mainandTotalContacts = document.getElementById("mainandTotalContacts");
var totalContacts = document.getElementById("totalContacts");
var favNum = document.getElementById("favNum");
var emergencyNum = document.getElementById("emergencyNum");
var searchBar = document.getElementById("searchBar");
var mainContent = document.getElementById("mainContent");
var favouriteSection = document.getElementById("favoritesSection");
var emergencySection = document.getElementById("emergencySection");

var contactArray = [];

if (localStorage.getItem("contacts") != null) {
  contactArray = JSON.parse(localStorage.getItem("contacts"));
  displayContacts();
  totalContactNumbers();
  favoriteContactNumbers();
  emergencyContactNumbers();
  mainContacntNumbers();
}

function totalContactNumbers() {
  totalContacts.textContent = contactArray.length;
}

function favoriteContactNumbers() {
  favNum.textContent = contactArray.filter((c) => c.favorite).length;
}

function emergencyContactNumbers() {
  emergencyNum.textContent = contactArray.filter((c) => c.emergency).length;
}

function mainContacntNumbers() {
  mainandTotalContacts.textContent = contactArray.length;
}

function saveContact() {
  var contact = {
    name: userName.value,
    number: userNumber.value,
    email: userEmail.value,
    address: userAddress.value,
    type: userType.value,
    notes: notes.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
  };
  contactArray.push(contact);
  addLocalStorage();
  totalContactNumbers();
  favoriteContactNumbers();
  emergencyContactNumbers();
  mainContacntNumbers();
  document.querySelector("form").reset();
}

saveBtn.addEventListener("click", function (event) {
  event.preventDefault();
  saveContact();
  modal.hide();
  displayContacts();
});
function displayContacts(contactsToDisplay = contactArray) {
  if (contactsToDisplay.length === 0) {
    mainContent.innerHTML = `
      <div class="text-center w-100 py-5">
        <i class="fa-solid fa-address-book contact-section position-relative mb-3"></i>
        <p class="text-secondary mb-0 fw-bold fs-6">No contacts found</p>
        <p class="text-secondary">Click "Add Contact" to get started</p>
      </div>`;
    mainContent.classList.add(
      "flex-column",
      "align-items-center",
      "justify-content-center",
    );
    mainContent.classList.remove("row", "flex-row");
  } else {
    mainContent.classList.remove(
      "align-items-center",
      "justify-content-center",
      "flex-column",
    );
    mainContent.classList.add("row", "g-3", "flex-row");

    var contactContainer = "";

    for (var i = 0; i < contactsToDisplay.length; i++) {
      var contact = contactsToDisplay[i];
      var firstLetter = contact.name
        ? contact.name.charAt(0).toUpperCase()
        : "?";

      contactContainer += `
      <div class="col-12 col-md-6">
        <div class="card border-0 shadow-sm rounded-4 p-3 ">
          
          <div class="d-flex mb-3">
            <div class="rounded-3 d-flex align-items-center justify-content-center text-white fw-bold fs-4 shadow-sm" 
                 style="width: 65px; height: 65px; background: linear-gradient(135deg, #6f42c1, #0d6efd);">
              ${firstLetter}
            </div>
            <div class="ms-3">
              <h5 class="mb-1 fw-bold text-dark">${contact.name}</h5>
              <div class="badge rounded-2 fw-medium px-2 py-2" style="background-color: #e7f1ff; color: #0d6efd;">
                <i class="fa-solid fa-phone me-1"></i> ${contact.number}
              </div>
            </div>
          </div>

          <div class="mb-3">
            <div class="d-flex align-items-center mb-2">
              <div class="rounded-2 d-flex align-items-center justify-content-center me-2" 
                   style="width: 30px; height: 30px; background-color: #f3f0ff; color: #8a3ffc;">
                <i class="fa-solid fa-envelope fs-7"></i>
              </div>
              <span class="text-secColor opacity-50 small">${contact.email}</span>
            </div>

            <div class="d-flex align-items-center mb-3">
              <div class="rounded-2 d-flex align-items-center justify-content-center me-2" 
                   style="width: 30px; height: 30px; background-color: #f0fff4; color: #198754;">
                <i class="fa-solid fa-location-dot fs-7"></i>
              </div>
              <span class="text-secColor opacity-50 small">${contact.address}</span>
            </div>

            <span class="badge rounded-pill fw-normal px-3 py-2 " style="background-color: #f0fff4; color: #198754; font-size: 0.75rem;">
              ${contact.type}
            </span>
          </div>
          <div class="mb-3" style="min-height: 20px;"> 
            <p class="text-secColor opacity-50 small mb-0 text-truncate" 
               style="max-width: 100%; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; white-space: normal;"
               title="${contact.notes}">
               ${contact.notes ? contact.notes : ""}
            </p>
          </div>

          <hr class="opacity-10 mb-3">

          <div class="d-flex justify-content-between align-items-center">
           <div class="d-flex gap-4 gap-sm-2 ">
              <button class="btn btn-sm rounded-3 border-0" style="background-color: #f0fff4; color: #198754;">
                <a href="tel:${contact.number}" class="text-decoration-none" style="color: inherit;">
                  <i class="fa-solid fa-phone"></i>
                </a>
              </button>
              <button class="btn btn-sm rounded-3 border-0" style="background-color: #f3f0ff; color: #8a3ffc;">
                <a href="mailto:${contact.email}" class="text-decoration-none" style="color: inherit;">
                  <i class="fa-solid fa-envelope"></i>
                </a>
              </button>
            </div>

            <div class="d-flex gap-4 gap-sm-3 text-secondary">
              <i id="favorite-icon${i}" class="fa-${contact.favorite ? "solid" : "regular"} fa-star cursor-pointer ${contact.favorite ? "active-favorite" : ""}"></i>
              <i id="emergency-icon${i}" class="fa-solid fa-heart-pulse cursor-pointer ${contact.emergency ? "active-emergency" : ""}"></i>
              <i id="edit-icon${i}" class="fa-solid fa-pen cursor-pointer"></i>
              <i data-index="${i}" class="fa-solid fa-trash delete-btn trash-icon"></i>
            </div>
          </div>

        </div>
      </div>`;
    }
    mainContent.innerHTML = contactContainer;
  }

  // ✅ بس لو عرض عادي (مش search)
  if (contactsToDisplay === contactArray) {
    favoriteContactContent();
    emergencyContactContent();
  }
}
mainContent.addEventListener("click", function (e) {
  // حذف
  if (e.target.classList.contains("delete-btn")) {
    const index = parseInt(e.target.getAttribute("data-index"));
    deleteContact(index);
  }

  // favorite
  if (e.target.matches("[id^='favorite-icon']")) {
    const index = parseInt(e.target.id.replace("favorite-icon", ""));
    contactArray[index].favorite = !contactArray[index].favorite;
    addLocalStorage();
    favoriteContactNumbers();
    displayContacts();
  }

  // emergency
  if (e.target.matches("[id^='emergency-icon']")) {
    const index = parseInt(e.target.id.replace("emergency-icon", ""));
    contactArray[index].emergency = !contactArray[index].emergency;
    addLocalStorage();
    emergencyContactNumbers();
    displayContacts();
  }

  // تعديل
  if (e.target.matches("[id^='edit-icon']")) {
    const index = parseInt(e.target.id.replace("edit-icon", ""));
    setEditContact(index);
  }
});

function deleteContact(index) {
  contactArray.splice(index, 1);
  totalContactNumbers();
  favoriteContactNumbers();
  emergencyContactNumbers();
  mainContacntNumbers();
  addLocalStorage();
  displayContacts();
}

function editContact(index) {
  var contact = contactArray[index];
  userName.value = contact.name;
  userNumber.value = contact.number;
  userEmail.value = contact.email;
  userAddress.value = contact.address;
  userType.value = contact.type;
  notes.value = contact.notes;
  favoriteCheck.checked = contact.favorite;
  emergencyCheck.checked = contact.emergency;

  contactArray.splice(index, 1);
  totalContactNumbers();
  favoriteContactNumbers();
  emergencyContactNumbers();
  mainContacntNumbers();
  displayContacts();
  modal.show();
}

function addLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(contactArray));
}

function favoriteContactContent() {
  if (contactArray.filter((c) => c.favorite).length === 0) {
    favouriteSection.innerHTML = `<p class="text-secondary mb-0">No recent activity</p>`;
    favouriteSection.classList.add("justify-content-center");
  } else {
    favouriteSection.classList.remove("justify-content-center");
    var favContent = "";
    contactArray.forEach((contact, _index) => {
      if (contact.favorite) {
        favContent += `<div  class="d-flex align-items-center mx-auto mb-3 px-3 rounded-3 p-2 favSecContent">
           <div class=" favUserLogo rounded-3 d-flex  align-items-center justify-content-center text-white fw-bold fs-4 shadow-sm" >
              ${contact.name.charAt(0).toUpperCase()}
            </div>
          <div class="ms-3 d-flex flex-column">
          <span class="text-dark fw-bold">${contact.name}</span>
          <div class="text-secColor opacity-50 small">${contact.number}</div>
          </div>

          <div class="flex-end ms-auto">
          <a href="tel:${contact.number}" class="text-decoration-none position-relative phone-icon">
             <i class="fa-solid fa-phone"></i>
              </a>
           </div>
          </div>

          
        </div>`;
      }
    });
    favouriteSection.innerHTML = favContent;
  }
}

function emergencyContactContent() {
  if (contactArray.filter((c) => c.emergency).length === 0) {
    emergencySection.innerHTML = `<p class="text-secondary mb-0">No emergency contacts</p>`;
    emergencySection.classList.add("justify-content-center");
  } else {
    emergencySection.classList.remove("justify-content-center");
    var favContent = "";
    contactArray.forEach((contact, _index) => {
      if (contact.emergency) {
        favContent += `<div  class="d-flex align-items-center mx-auto mb-3 px-3 rounded-3 p-2 emrgSecContent">
           <div class=" favUserLogo rounded-3 d-flex  align-items-center justify-content-center text-white fw-bold fs-4 shadow-sm" >
              ${contact.name.charAt(0).toUpperCase()}
            </div>
          <div class="ms-3 d-flex flex-column">
          <span class="text-dark fw-bold">${contact.name}</span>
          <div class="text-secColor opacity-50 small">${contact.number}</div>
          </div>

          <div class="flex-end ms-auto">
          <a href="tel:${contact.number}" class="text-decoration-none position-relative phone-icon">
             <i class="fa-solid fa-phone"></i>
              </a>
           </div>
          </div>

          
        </div>`;
      }
    });
    emergencySection.innerHTML = favContent;
  }
}

var editIndex = null;
function setEditContact(index) {
  editIndex = index;
  var contact = contactArray[index];

  // تعبئة البيانات في الفورم
  userName.value = contact.name;
  userNumber.value = contact.number;
  userEmail.value = contact.email;
  userAddress.value = contact.address;
  userType.value = contact.type;
  notes.value = contact.notes;
  favoriteCheck.checked = contact.favorite;
  emergencyCheck.checked = contact.emergency;

  // تبديل الأزرار
  updateBtn.classList.remove("d-none");
  saveBtn.classList.add("d-none");

  modal.show();
}
function updateContact() {
  if (editIndex !== null) {
    var updatedContact = {
      name: userName.value,
      number: userNumber.value,
      email: userEmail.value,
      address: userAddress.value,
      type: userType.value,
      notes: notes.value,
      favorite: favoriteCheck.checked,
      emergency: emergencyCheck.checked,
    };

    contactArray[editIndex] = updatedContact; // تحديث العنصر في مكانه
    addLocalStorage();

    // تحديث الأرقام والواجهة
    totalContactNumbers();
    favoriteContactNumbers();
    emergencyContactNumbers();
    mainContacntNumbers();
    displayContacts();

    // إعادة ضبط الفورم والأزرار
    document.querySelector("form").reset();
    saveBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");

    editIndex = null;
    modal.hide();
  }
}
updateBtn.addEventListener("click", function (event) {
  event.preventDefault();

  // 1. تنفيذ عملية التحديث الفعلي في المصفوفة والـ LocalStorage
  updateContact();

  // 2. إعادة الأزرار لوضعها الطبيعي (إظهار زر الحفظ العادي وإخفاء زر التحديث)
  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");

  // 3. إخفاء المودال بعد انتهاء التعديل
  modal.hide();
});
// هذا الكود يتنفذ تلقائياً بمجرد إغلاق المودال بأي طريقة
document
  .getElementById("staticBackdrop")
  .addEventListener("hidden.bs.modal", function () {
    // 1. إعادة ضبط الفورم (مسح الخانات)
    document.querySelector("form").reset();

    // 2. التأكد من عودة الأزرار لوضعها الأصلي (إظهار Save وإخفاء Update)
    saveBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");

    // 3. تصفير الـ index الخاص بالتعديل لضمان عدم حدوث تداخل
    editIndex = null;
  });

function searchContacts(query) {
  query = query.toLowerCase();
  var filteredContacts = contactArray.filter(function (contact) {
    return (
      contact.name.toLowerCase().includes(query) ||
      contact.number.includes(query) ||
      contact.email.toLowerCase().includes(query)
    );
  });
  return filteredContacts;
}
searchBar.addEventListener("input", function () {
  var query = searchBar.value.toLowerCase();

  var filteredContacts = contactArray.filter(function (contact) {
    return (
      contact.name.toLowerCase().includes(query) ||
      contact.number.includes(query) ||
      contact.email.toLowerCase().includes(query)
    );
  });

  // استدعاء وظيفة العرض مع النتيجة المفلترة
  displayContacts(filteredContacts);
});
