async function getJoke(){
    document.getElementById("setup").innerText = "Loading...";
    document.getElementById("punchline").innerText = "";

    try{
        const res = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await res.json();

        document.getElementById("setup").innerText = data.setup;
        document.getElementById("punchline").innerText = data.punchline;

    }catch(error){
        document.getElementById("setup").innerText = "Failed to load joke.";
        document.getElementById("punchline").innerText = "";
    }
}
