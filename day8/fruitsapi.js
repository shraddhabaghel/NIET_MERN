fetch('https://sweetfruit.vercel.app/fruits')
  .then(res => res.json())
  .then(data => {
    const fruit = data[5];
    document.getElementsByTagName('h1')[0].textContent += fruit.name;
    document.getElementsByTagName('h3')[0].textContent += fruit.color;
    document.getElementsByTagName('h4')[0].textContent += fruit.taste;
  })
  .catch(error => console.error("Error fetching data:", error));
