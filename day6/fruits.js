const fruits=["🍌","🍇","🍎","🍌","🍇","🍎","🍌","🍇","🍎"]
n=fruits.length;
for(i=0;i<n;i++){
    console.log(i,fruits[i]);
    if(fruits[i]=="🍎"){
        document.getElementById('a').textContent+="🍎"
    }  
    else if(fruits[i]=="🍇"){
        document.getElementById('b').textContent+="🍇"
    }else{
        document.getElementById('c').textContent+="🍌"
    }
}