//syntax

// class class-name{
     // properties,functionalities
// }

class employee{
    setemployee(id,name,desg,salary){
        this.id=id,
        this.name=name,
        this.desg=desg,
        this.salary=salary
    }

    printemployee(){
        console.log(this.id)
    }
}

// Create object
// object_name=new class-name()

emp=new employee()
emp.setemployee(1001,'dim','engg','124562')
emp.printemployee()







// create class for students(roll no,name,grade,result)
// print student name,roll no,pass/failed


class students{
    setstudents(name,roll,grade,result){
        this.name =name,
        this.roll =roll,
        this.grade =grade,
        this.result =result
    }

    printstudents(){
        console.log(this.name,this.roll,this.result,this.grade)
    }
}

e = new students()
e.setstudents('amal','10','pass','o')
e.printstudents()