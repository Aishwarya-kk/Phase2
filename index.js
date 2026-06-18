class family{
   constructor(name,age){
      this.name=name;
      this.age=age;
   }
   belong(){
      console.log("famliy memebers are");
   }
}
class krish extends family{
   constructor(name,age)
   {
      console.log("1st head of family");
      super(name,age);
    
   }
   head(){
      console.log(`${this.name} is head of family`);
   }

}
class lalitha extends family{
   constructor(name,age)
   {
      console.log("2nd head of family");
      super(name,age);

   }
   head(){
      console.log(`${this.name} is queen of family`);
   }

}
class krian extends family{
   constructor(name,age)
   {
      super(name,age);
   }
   head(){
      console.log(`${this.name} is 1st child of family`);
   }

}
class aishu extends family{
   constructor(name,age,who)
   {
      super(name,age);
      this.who=who;
   }
   head(){
      console.log(`${this.name} is last child of family`);
   }

}