import { LightningElement } from 'lwc';

export default class CalculatorLwc extends LightningElement {

    num1; //100
    num2; //300
    sum
    sub = 0;

    handlerChange(event){

         const name = event.target.name; //num2

         if(name === 'num1')
         {
            this.num1 = event.target.value; //100
         }
         else
         {
            this.num2 = event.target.value; //300
         }

         if(this.num1 != null && this.num2 != null )
         {
             this.sum = parseInt(this.num1) + parseInt(this.num2);//because this.num1 and this.num2 
                                              // come from <lightning-input> as strings, not numbers.
                     //So if you don’t use parseInt(), JavaScript will concatenate instead of adding.
             this.sub = this.num1 - this.num2;
         }
        }
    }
    