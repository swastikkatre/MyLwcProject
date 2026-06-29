import { LightningElement } from 'lwc';

export default class CalculatorParentToChildComponent extends LightningElement {
   number1;
    number2;

     handlerChange1(event){
         this.number1 = event.target.value;
     }

     handlerChange2(event){
         this.number2 = event.target.value;
     }
}