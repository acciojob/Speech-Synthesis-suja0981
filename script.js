// Your script here.
const msg = new SpeechSynthesisUtterance();

const voicesDropdown = document.querySelector("#voices");
const rate = document.querySelector("#rate");
const pitch = document.querySelector("#pitch");
const textarea = document.querySelector('textarea[name="text"]');
const speakButton = document.querySelector("#speak");
const stopButton = document.querySelector("#stop");

let voices = [];

// Get all available voices
function populateVoices() {
  voices = speechSynthesis.getVoices();

  voicesDropdown.innerHTML = "";

  if (voices.length === 0) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No voices available";
    voicesDropdown.appendChild(option);
    return;
  }

  voices.forEach(function (voice) {
    const option = document.createElement("option");

    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;

    voicesDropdown.appendChild(option);
  });
}

// Load voices
populateVoices();

speechSynthesis.addEventListener("voiceschanged", populateVoices);

// Set selected voice
function setVoice() {
  const selectedVoice = voices.find(function (voice) {
    return voice.name === voicesDropdown.value;
  });

  if (selectedVoice) {
    msg.voice = selectedVoice;
  }
}

// Rate slider
rate.addEventListener("input", function () {
  msg.rate = Number(this.value);
});

// Pitch slider
pitch.addEventListener("input", function () {
  msg.pitch = Number(this.value);
});

// Initial rate and pitch
msg.rate = Number(rate.value);
msg.pitch = Number(pitch.value);

// Speak
function speak() {
  const text = textarea.value.trim();

  // Don't speak empty text
  if (text === "") {
    return;
  }

  // Handle no voices
  if (voices.length === 0) {
    alert("No voices available");
    return;
  }

  speechSynthesis.cancel();

  msg.text = text;
  setVoice();

  speechSynthesis.speak(msg);
}

// Stop
function stop() {
  speechSynthesis.cancel();
}

// Voice change
voicesDropdown.addEventListener("change", function () {
  setVoice();

  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();

    setTimeout(function () {
      speak();
    }, 50);
  }
});

// Buttons
speakButton.addEventListener("click", speak);
stopButton.addEventListener("click", stop);