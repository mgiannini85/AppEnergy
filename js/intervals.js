const intervalRegistry = {};

// Ferma tutti gli intervalli registrati
function stopAllIntervals() {
    for (const key in intervalRegistry) {
        clearInterval(intervalRegistry[key]);
        console.log(`⏹️ Intervallo "${key}" fermato`);
    }
    Object.keys(intervalRegistry).forEach(k => delete intervalRegistry[k]);
}