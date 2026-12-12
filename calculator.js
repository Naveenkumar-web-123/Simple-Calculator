let input=document.querySelector(".input")
let allclear=document.querySelector(".ca")
let clear=document.querySelector(".clear")
let del=document.querySelector(".del")


function clickk(num){
    input.value+=num
}

function cal(){
    try{
   input.value=eval(input.value)
    }
    catch(err)
{
    input.value="error"
    input.value="";
}
}
function clearr(){
     input.value="";
}

function caa(){
     input.value="";
}

function dell(){
    input.value=input.value.slice(0,-1)
}

document.addEventListener("keydown",(event)=>{
          let key=event.key
        if("0123456789+-*/".includes(key))  {
            document.getElementById('display').value+=key
        }

        if(key==="Enter"){
            cal()
        }
        else if(key===""){
            return"error"
        }
        if(key==="Backspace"){
            dell()
        }
})
  
