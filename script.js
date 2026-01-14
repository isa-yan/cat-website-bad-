var meow = ["meow","mrrp","ma-ah!","MEOWOOWOWOOWOWOOWOWOOWOWO"]

const meoww = document.getElementById("meoww")
const draggie = document.getElementById("draggie")
const food = document.getElementById("food")
const edible = document.getElementById("why_edible")

food.draggable=true

meoww.onclick = function click(){
    var ask = prompt('meow')
    if (ask=="meow"){
        alert('meow')
    }

    if (ask=="mrrp"){
        alert('mrrp')
    }

    if (ask=="woof"){
        alert('dogs drool, catz rule :3')
    }

    if (ask=="why"){
        alert("you're no fun :(")
    }  

    draggable=True


}

function overlap(){
    const why_edibleR = edible.getBoundingClientRect()
    const meowwR = meoww.getBoundingClientRect()

    if (isOverlapping(why_edibleR,meowwR)){
        alert("hey you discovered something!")
    }


    }

