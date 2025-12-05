let date = new Date();

let user_consent = false;
let audio_enabled = true;

document.addEventListener('DOMContentLoaded', function() {
    const enter_btn = document.getElementById('enter-btn');
    const dz_flag = document.getElementById('dz');
    const mouloudia_audio = document.getElementById('mouloudia-audio');
    const year_stuff = document.getElementsByClassName('current-year');
    const audio_switch = document.getElementById('audio-switch-btn');

    // this is a trap to get the user's consent (:<
    enter_btn.addEventListener('click', function() {
        const el_screen = document.getElementById('start-screen');
        el_screen.style = "display: none;";
        user_consent = true; // BWAHAHAHAHA
    });

    if (!audio_enabled) {
        dz_flag.remove();
    }

    // DZ DZDZDZDZDZ
    dz_flag.addEventListener('mouseover', function () {
        if (user_consent&& audio_enabled) mouloudia_audio.play();
    });
    
    dz_flag.addEventListener('mouseout', function () {
        if (user_consent && audio_enabled) mouloudia_audio.pause();
    });
    

    function update_audio_text() {
        audio_switch.textContent = "Page's Audio: " + (audio_enabled ? "ON" : "OFF");
    }

    update_audio_text();
    audio_switch.addEventListener('click', function() {
        audio_enabled = !audio_enabled;
        console.log(audio_enabled);
        update_audio_text()
    });


    // set every year-element
    for (var i = 0; i < year_stuff.length; i++) {
        year_stuff[i].textContent = date.getFullYear();
    }
});