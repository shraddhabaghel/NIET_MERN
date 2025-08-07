// https://pokeapi.co/api/v2/pokemon

async function myData() {
    let inputField = document.getElementById('poke');
    let pImage = inputField.value.toLowerCase();
    console.log(pImage);
    inputField.value = ''; 

    let response=await fetch(`https://pokeapi.co/api/v2/pokemon/${pImage}`)
    try{

            if (!response.ok) {
                //throw new Error(`Pokemon not found: ${pImage}`);
                alert(`Pokemon not found:${pImage}`)
            }
            return response.json()

        .then(data => {
            console.log(data.sprites.front_default);
            let photo = document.getElementById('p');
            photo.src = data.sprites.front_default;
            photo.style.display = 'block';
        })
    } catch(error) {
        console.error("Error is" + Error.message)
        
    }
}
