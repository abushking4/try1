// async functions

function async1() {
    console.log("start");
    printSomethingAfterDelay();
    console.log("end");
}

function printSomethingAfterDelay() {
    setTimeout(() => {
        console.log("Hi");
    }, 3000);
    console.log("wait");
}


function async2() {
    console.log("start");
    getSomethingAfterDelay((result) => console.log(`result: ${result}`)); 
    console.log("end");
}

function getSomethingAfterDelay(callback) {
    setTimeout(() => {
        const a = 38;
        const b = 4;
        c = a + b;
        callback(c);
    }, 3000);
}


function cw1() {
    console.log("start");
    printSmileyAfterDelay();
    console.log("end");
}

function printSmileyAfterDelay() {
    setTimeout(() => {
        console.log('😊')
    }, 3000);
}

function cw2() {
    console.log("start");
    getSmileyAfterDelay((smile) => console.log(smile));
    console.log("end");
}


function getSmileyAfterDelay(callback) {
    setTimeout(() => {
        callback('😊');
    }, 3000);
}



function cw3() {
    console.log("start");
    getRandomNumAfterDelay((num => console.log(num)));
    console.log("end");
}


function getRandomNumAfterDelay(callback) {
    setTimeout(() => {
        const num = Math.random();
        callback(num);
    }, 3000);
}



function cw4() {
    getUserLocation((location)=>{
        console.log(location);
        displayLocationOnMap(location);
    })
}
    



function getUserLocation(callback) {
    navigator.geolocation.getCurrentPosition((position)=>{
        const location = `${position.coords.latitude} ,${position.coords.longitude}`;
        callback(location)
    })
}


function displayLocationOnMap(location) {
    const url = `https://www.google.com/maps?q=${location}`;
    // window.open(url, "_blank");
    window.open(url, "_blank", "with=600, height=400");
}




























