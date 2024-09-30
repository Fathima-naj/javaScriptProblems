function triangle(x,y,z){
    // Check for equilateral triangle
    if (x == y && y==z)
        console.log("Equilateral Triangle")

    //Check for isosceles triangle
    else if(x == y || y == z || z == x)
    console.log("Isoceles Triangle")


    //Otherwise scelene triangle
    else
    console.log("Scalene Triangle")
}


console.log(triangle(10,20,30))