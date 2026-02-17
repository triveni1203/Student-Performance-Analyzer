import java.util.*;

class Student{
String name;
String roll;
double percent;
String result;

Student(String n,String r,double p,String res){
name=n;
roll=r;
percent=p;
result=res;
}
}

public class StudentManager{

static ArrayList<Student> list=new ArrayList<>();

public static void addStudent(String name,String roll,double percent,String result){
list.add(new Student(name,roll,percent,result));
}

public static void display(){
System.out.println("Stored Students:");
for(Student s:list){
System.out.println(s.name+" | "+s.roll+" | "+s.percent+"% | "+s.result);
}
}

public static void main(String args[]){

addStudent("Ravi","101",82,"PASS");
addStudent("Anu","102",34,"FAIL");

display();
}
}
