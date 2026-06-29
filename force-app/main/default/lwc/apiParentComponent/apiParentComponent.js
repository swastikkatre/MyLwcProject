import { LightningElement } from 'lwc';

export default class apiParentComponent extends LightningElement {

    fname;
    lname;

     handlerChange1(event){
         this.fname = event.target.value;
     }

     handlerChange2(event){
         this.lname = event.target.value;
     }
}