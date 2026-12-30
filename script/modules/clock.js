const TIME_ZONE = "Asia/Jakarta";
const clockElement = document.getElementById("clock");
const secondsElement = document.getElementById("seconds");
const timezoneElement = document.getElementById("timezone");
const gregorianElement = document.getElementById("gregorian-date");
const hijriElement = document.getElementById("hijri-date");

function updateClock() {
    const now = new Date();

    // 1. JAM DIGITAL
    try {
        clockElement.textContent = new Intl.DateTimeFormat("id-ID", {
            timeZone: TIME_ZONE,
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        }).format(now);

        secondsElement.textContent = new Intl.DateTimeFormat("id-ID", {
            timeZone: TIME_ZONE,
            second: "2-digit"
        }).format(now);

        timezoneElement.textContent = "WIB";
    } catch (error) {
        console.error("Clock Error:", error);
    }

    // 2. TANGGAL MASEHI
    try {
        gregorianElement.textContent =
            new Intl.DateTimeFormat("id-ID", {
                timeZone: TIME_ZONE,
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }).format(now);
    } catch (error) {
        console.error("Gregorian Error:", error);
        gregorianElement.textContent = "Tanggal tidak tersedia";
    }

    // 3. TANGGAL HIJRIAH
    try {
        hijriElement.textContent =
            new Intl.DateTimeFormat(
                "id-ID-u-ca-islamic-umalqura",
                {
                    timeZone: TIME_ZONE,
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            ).format(now);
    } catch (error) {
        console.error("Hijri Error:", error);
        hijriElement.textContent = "Kalender tidak tersedia";
    }
}

updateClock();
setInterval(updateClock, 1000);
