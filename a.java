create table user(name varchar(30),age int,salary int);
insert into user value("aishu", 19, 2000);

 create database slq;
create table if not exits aishu;


drop database aishu ;
drop database if exits aishu;

use user;

show database;
show table;
create table a(name varchar(30),age int,id unqiue int);

create table b(name varchar(30),id primary key int,salary int);

select * from user;

select name,age, salary from user;

select name form user
where salary >=5000;
 
