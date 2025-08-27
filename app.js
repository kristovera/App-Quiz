// Data pertanyaan kuis
var questions = [
  {
    question: "Apa fungsi dari elemen HTML <p>?",
    option1: "Menentukan gaya CSS untuk elemen.",
    option2: "Membuat dan menginisialisasi objek.",
    option3: "Mengelola koneksi database.",
    option4: "Menampilkan teks paragraf.",
    answer: "Menampilkan teks paragraf.",
  },
  {
    question: "Kata kunci apa yang digunakan untuk membuat judul di HTML?",
    option1: "this",
    option2: "new",
    option3: "create",
    option4: "h1",
    answer: "h1",
  },
  {
    question: "Apa yang dimaksud dengan kata kunci 'src' dalam elemen <img> di HTML?",
    option1: "Sumber gambar.",
    option2: "Objek prototype dari konstruktor.",
    option3: "Alamat URL saat ini.",
    option4: "Kata kunci yang sudah dipesan tanpa makna khusus.",
    answer: "Sumber gambar.",
  },
  {
    question: "Apa tujuan dari atribut 'href' dalam elemen <a> di HTML?",
    option1: "Mendefinisikan nama konstruktor.",
    option2: "Menyimpan data pribadi untuk objek.",
    option3: "Menambahkan metode dan properti ke semua instansi objek.",
    option4: "Menentukan URL tujuan tautan.",
    answer: "Menentukan URL tujuan tautan.",
  },
  {
    question: "Bagaimana cara menambahkan warna latar belakang pada elemen HTML?",
    option1: "Menggunakan notasi 'dot' (contohnya, obj.property).",
    option2: "Dengan memanggil fungsi terpisah dengan nama properti.",
    option3: "Dengan menggunakan atribut 'style' dan properti 'background-color'.",
    option4: "Dengan menggunakan properti 'prototype' dari konstruktor.",
    answer: "Dengan menggunakan atribut 'style' dan properti 'background-color'.",
  },
];

// Variabel global elemen
var startBtn = document.querySelector(".startBtn");
var login_form = document.querySelector(".login_form");
var infoBox = document.querySelector(".info_box");
var quizStart = document.querySelector(".quiz_container");
var resultbox = document.querySelector(".result_box");
var scoreText = document.querySelector(".score_text");
var countDown = document.getElementById("timer");
var qustionNo = document.getElementById("qustionNo");
var qustionsContainer = document.getElementById("qustionsContainer");
var userEmail = document.getElementById("userEmail");
var userPass = document.getElementById("userPass");

var index = 0;      // Index pertanyaan saat ini
var score = 0;      // Skor jawaban benar
var counter;        // Timer interval
var timeValue = 15; // Waktu untuk tiap soal (detik)


// Registration Form
var singUpName = document.getElementById("sName");
var singUpEmail = document.getElementById("sEmail");
var singUpPass = document.getElementById("sPass");

function submitForm(){
    event.preventDefault();
    var registerUser = {
        name: singUpName.value,
        email: singUpEmail.value,
        password: singUpPass.value,
    }

    console.log("registerUser",registerUser)

    localStorage.setItem("registerUser", JSON.stringify(registerUser));
    window.location.href = "./index.html"
}




// Fungsi login
function loginForm() {
  var user = localStorage.getItem("registerUser");
  if (!user) {
    Swal.fire('Info', 'Silahkan daftarkan akun anda terlebih dahulu', 'info');
    return;
  }

  var getUserData = JSON.parse(user);

  if (userEmail.value === getUserData.email && userPass.value === getUserData.password) {
    // Sembunyikan form login, tampilkan info box
    login_form.style.display = "none";
    infoBox.style.display = "block";

    // Reset tombol start dan quiz
    startBtn.style.display = "none";
    quizStart.style.display = "none";
    resultbox.style.display = "none";

    Swal.fire({
      icon: "success",
      title: "Berhasil Masuk",
      timer: 1500,
      showConfirmButton: false,
    });
  } else {
    Swal.fire('Gagal', 'Email atau password salah', 'error');
  }
}

// Fungsi tombol lanjut dari info box ke start button
function enterQuiz() {
  infoBox.style.display = "none";
  startBtn.style.display = "block";
}

// Fungsi mulai kuis setelah klik tombol start
function startQuiz() {
  startBtn.style.display = "none";
  quizStart.style.display = "block";
  index = 0;
  score = 0;
  renderQuestions();
}

// Fungsi tampilkan pertanyaan
function renderQuestions() {
  clearInterval(counter);
  startTimer(timeValue);

  if (index >= questions.length) {
    // Semua pertanyaan selesai, tampilkan hasil
    showResult();
    return;
  }

  var questionValue = questions[index];
  qustionNo.innerText = index + 1;

  qustionsContainer.innerHTML = `
    <div id="qustions">
      <span>${index + 1}</span>
      <p>${questionValue.question}</p>
    </div>
    <div class="options_list">
      <label class="options"><input type="radio" name="options" value="${questionValue.option1}">${questionValue.option1}<span class="checkmark"></span></label>
      <label class="options"><input type="radio" name="options" value="${questionValue.option2}">${questionValue.option2}<span class="checkmark"></span></label>
      <label class="options"><input type="radio" name="options" value="${questionValue.option3}">${questionValue.option3}<span class="checkmark"></span></label>
      <label class="options"><input type="radio" name="options" value="${questionValue.option4}">${questionValue.option4}<span class="checkmark"></span></label>
    </div>
    <button class="btn-submit" onclick="checkAnswer()">Submit Jawaban</button>
  `;
}

// Fungsi timer tiap soal
function startTimer(time) {
  countDown.textContent = time;
  counter = setInterval(() => {
    time--;
    countDown.textContent = time;
    if (time < 0) {
      clearInterval(counter);
      alert("Waktu habis!");
      index++;
      renderQuestions();
    }
  }, 1000);
}

// Fungsi cek jawaban user dan lanjut ke soal berikutnya
function checkAnswer() {
  var options = document.getElementsByName("options");
  var selected = null;

  for (var opt of options) {
    if (opt.checked) {
      selected = opt.value;
      break;
    }
  }

  if (!selected) {
    Swal.fire('Pilih jawaban dulu!', '', 'warning');
    return;
  }

  clearInterval(counter);

  if (selected === questions[index].answer) {
    score++;
  }

  index++;
  renderQuestions();
}
function showResult() {
  quizStart.style.display = "none";
  resultbox.style.display = "flex";

  var percentage = Math.round((score / questions.length) * 100);

  scoreText.innerHTML = `
    <p>Skor Anda: <b>${score}</b> dari <b>${questions.length}</b> pertanyaan</p>
    <p>Persentase: <b>${percentage}%</b></p>
  `;

  updateProgress(percentage);  // <-- Panggil update animasi progress

  // Reset timer text
  countDown.textContent = "00";
}


// Fungsi keluar dari kuis (reload halaman)
function quit() {
  location.reload();
}

// Inisialisasi tampilan halaman saat load
window.onload = function () {
  login_form.style.display = "block";
  infoBox.style.display = "none";
  startBtn.style.display = "none";
  quizStart.style.display = "none";
  resultbox.style.display = "none";
};

function updateProgress(percent) {
  const progressCircle = document.querySelector(".circular-progress");
  const progressValue = document.querySelector(".progress-value");

  if (!progressCircle || !progressValue) return;

  // Update teks persentase
  progressValue.textContent = percent + "%";

  // Update background conic-gradient untuk visual progress
  progressCircle.style.setProperty(
    "--progress-degree",
    `${percent * 3.6}deg`
  );

  progressCircle.style.background = `conic-gradient(#007B8A ${percent * 3.6}deg, #eee 0deg)`;
}

