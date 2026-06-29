import { LightningElement } from 'lwc';

export default class dataBinding1 extends LightningElement 
{

    fname;
    lname;
    city;

    handlerChange(event){
          this.fname = event.target.value; //SWASTIK
    }

    handlerChange1(event){
          this.lname = event.target.value;
    }

    handlerChange2(event){
         this.city = event.target.value;
    }

    
}